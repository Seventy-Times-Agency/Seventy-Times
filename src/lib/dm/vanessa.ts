/** Vanessa's answer to a DM: builds the conversation, runs her tools. */
import type Anthropic from "@anthropic-ai/sdk";
import { getAnthropic, pickModel } from "@/lib/anthropicClient";
import { SUBMIT_LEAD_TOOL } from "@/lib/chatLead";
import { getDmSystemPrompt, VANESSA_RULES } from "@/lib/systemPrompt";
import { createLeakGuard, LEAK_REPLY } from "@/lib/vanessaGuard";
import { stripMoods } from "@/lib/vanessaMood";
import type { DmChannel } from "./meta";
import { toPlainText, type DmLocale } from "./text";

/** One stored message of a conversation. */
export type DmEntry = {
  mid: string;
  from: "client" | "vanessa" | "team";
  text: string;
  at: number;
};

const HUMAN_MARK = "[a human colleague wrote]";
const MAX_TOOL_ROUNDS = 3;

const CALL_TEAMMATE_TOOL: Anthropic.Tool = {
  name: "call_teammate",
  description:
    "Ask a human from the team to look at this conversation. They get a " +
    "notification with your reason. Use it when the person needs a human " +
    "rather than you.",
  input_schema: {
    type: "object",
    properties: {
      reason: {
        type: "string",
        description: "One or two sentences in Russian: who writes and what they need.",
      },
    },
    required: ["reason"],
  },
};

/** History as Claude messages: starts with the client, roles alternate. */
export function toMessages(entries: DmEntry[]): Anthropic.MessageParam[] {
  const out: { role: "user" | "assistant"; content: string }[] = [];
  for (const e of entries) {
    const role = e.from === "client" ? "user" : "assistant";
    const content = e.from === "team" ? `${HUMAN_MARK} ${e.text}` : e.text;
    const last = out[out.length - 1];
    if (last?.role === role) last.content += `\n${content}`;
    else out.push({ role, content });
  }
  if (out[0]?.role === "assistant") {
    out.unshift({ role: "user", content: "[the conversation was opened from our side]" });
  }
  return out;
}

export type DmToolResult = { text: string; isError?: boolean };

export type ReplyRequest = {
  channel: DmChannel;
  locale: DmLocale;
  entries: DmEntry[];
  /** Facts about this person and moment; changes per request, not cached. */
  context: string;
  runTool(name: string, input: unknown): Promise<DmToolResult>;
};

export async function writeReply(req: ReplyRequest): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");
  const client = getAnthropic(apiKey);

  const messages = toMessages(req.entries);
  const said: string[] = [];
  for (let round = 0; ; round++) {
    const res = await client.messages.create(
      {
        model: pickModel(),
        max_tokens: 700,
        temperature: 0.7,
        system: [
          // Same for everyone in this channel and language, so cached.
          {
            type: "text",
            text: getDmSystemPrompt(req.locale, req.channel),
            cache_control: { type: "ephemeral" },
          } as Anthropic.TextBlockParam,
          { type: "text", text: req.context },
        ],
        messages,
        tools: [SUBMIT_LEAD_TOOL, CALL_TEAMMATE_TOOL],
      },
      {
        timeout: 40_000,
        maxRetries: 1,
        // This SDK version needs the header for cache_control to work.
        headers: { "anthropic-beta": "prompt-caching-2024-07-31" },
      },
    );
    for (const block of res.content) {
      if (block.type === "text" && block.text.trim()) said.push(block.text.trim());
    }
    if (res.stop_reason !== "tool_use" || round >= MAX_TOOL_ROUNDS) break;

    const results: Anthropic.ToolResultBlockParam[] = [];
    for (const block of res.content) {
      if (block.type !== "tool_use") continue;
      const result = await req.runTool(block.name, block.input);
      results.push({
        type: "tool_result",
        tool_use_id: block.id,
        content: result.text,
        is_error: result.isError,
      });
    }
    messages.push(
      { role: "assistant", content: res.content },
      { role: "user", content: results },
    );
  }

  const raw = said.join("\n\n").replaceAll(HUMAN_MARK, "");
  if (createLeakGuard(VANESSA_RULES).leaks(raw)) {
    console.warn("[DM] prompt leak blocked");
    return LEAK_REPLY[req.locale];
  }
  return toPlainText(stripMoods(raw, true).text);
}
