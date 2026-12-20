"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import VanessaAvatar from "@/components/ui/VanessaAvatar";
import { VanessaPose } from "@/components/vanessa/VanessaPicture";
import VanessaMoodFace from "@/components/vanessa/VanessaMoodFace";
import { isVanessaMood, type VanessaMood } from "@/lib/vanessaMood";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "@/i18n/context";
import { track } from "@/lib/analytics";
import { captureUtm, readUtm } from "@/lib/utm";
import { readConsent } from "@/lib/consent";
import styles from "@/components/overlays/chat/ChatWidget.module.css";
import { createStreamPacer } from "@/components/overlays/chat/streamPacer";
import { useDictation } from "@/components/overlays/chat/useDictation";

type Message = {
  role: "user" | "assistant";
  content: string;
  /** Sent by voice: the bubble shows a small mic. */
  voice?: boolean;
};

// Longest voice message before it is sent on its own.
const MAX_VOICE_MS = 60_000;

// **bold** is the only markup Vanessa uses; everything else stays text.
function renderRich(text: string): ReactNode {
  if (!text.includes("**")) return text;
  return text.split(/(\*\*[^*\n]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  );
}

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
}

function formatClock(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  );
}

const STORAGE_KEY = "st-chat-history-v1";
const SESSION_KEY = "st-chat-session-v1";
const NUDGE_KEY = "st-chat-nudge-v1";
const MAX_STORED = 50;
// How long the visitor sits on the page before Vanessa offers a hand.
const NUDGE_DELAY_MS = 18_000;

function getSessionId(): string {
  try {
    const existing = window.localStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const fresh =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(SESSION_KEY, fresh);
    return fresh;
  } catch {
    return `s-${Date.now().toString(36)}`;
  }
}

export default function ChatWidget() {
  const { t, locale } = useT();
  const [open, setOpen] = useState(false);
  // Counts chat openings so the avatar nods each time the panel opens.
  const [opens, setOpens] = useState(0);
  useEffect(() => {
    if (open) setOpens((n) => n + 1);
  }, [open]);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: t.chatGreeting },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  // A first message handed over by an "Ask her" button elsewhere on the site.
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  // Vanessa's "happy" pose after she captured a lead, until the next message.
  const [celebrate, setCelebrate] = useState(false);
  // Her face in the header: "thinking" while she types, then the mood the
  // reply names ({"mood"} events), "happy" after a captured lead.
  const [mood, setMood] = useState<VanessaMood>("warm");
  // True once the first characters of the current reply are on screen.
  const [replyStarted, setReplyStarted] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // Follow the bottom while the visitor hasn't scrolled up to read.
  const stickRef = useRef(true);
  const followRaf = useRef(0);
  const [showJump, setShowJump] = useState(false);
  const bubbleOpenRef = useRef(false);
  const {
    supported: voiceSupported,
    listening,
    transcript,
    error: voiceError,
    startedAt,
    start: startDictation,
    finish: finishDictation,
    cancel: cancelDictation,
    clearError: clearVoiceError,
  } = useDictation(locale);
  const [clock, setClock] = useState(0);
  const lastLocaleRef = useRef(locale);

  // Hydrate history from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Message[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          const restored = parsed.slice(-MAX_STORED);
          // The greeting is stored with the history, so a returning
          // visitor would see whatever wording it had back then (e.g. an
          // old spelling of Vanessa's name). When the stored history
          // still starts at the greeting (not trimmed), refresh it to
          // the current copy; the conversation itself is untouched.
          if (parsed.length < MAX_STORED && restored[0]?.role === "assistant") {
            restored[0] = { role: "assistant", content: t.chatGreeting };
          }
          setMessages(restored);
        }
      }
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
    // Mount-only: a later language switch swaps the greeting in the
    // locale effect below, so re-running this would clobber history.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist on change (after hydration, to avoid overwriting with greeting).
  // Streamed assistant replies push state on every token — without a
  // debounce we'd hit localStorage ~50–200 times per reply, which is
  // synchronous and blocks the main thread on slower devices. We also
  // flush the latest state on unmount so a fast-close-after-streaming
  // doesn't drop the last few tokens of context.
  useEffect(() => {
    if (!hydrated) return;
    const writeNow = () => {
      try {
        const tail = messages.slice(-MAX_STORED);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tail));
      } catch {
        // ignore quota errors
      }
    };
    const handle = window.setTimeout(writeNow, 400);
    return () => {
      window.clearTimeout(handle);
      // If the component unmounts while the timer is still pending,
      // make one last synchronous write so nothing is lost.
      writeNow();
    };
  }, [messages, hydrated]);

  useEffect(() => {
    const handler = (e: Event) => {
      setOpen(true);
      const prompt = (e as CustomEvent<{ prompt?: string } | undefined>).detail?.prompt;
      if (typeof prompt === "string" && prompt.trim()) setPendingPrompt(prompt.trim());
    };
    window.addEventListener("open-chat", handler);
    return () => window.removeEventListener("open-chat", handler);
  }, []);

  // Proactive teaser: after a short dwell, offer a hand — once per
  // browser session, only while the chat is closed. Keeps it from
  // nagging returning visitors or anyone who already engaged.
  useEffect(() => {
    if (open) return;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(NUDGE_KEY) === "1";
    } catch {
      // sessionStorage blocked — just skip the nudge.
      return;
    }
    if (seen) return;
    const timer = window.setTimeout(() => setShowNudge(true), NUDGE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Capture campaign attribution (utm_*, gclid, fbclid) once on mount so
  // a lead Vanessa captures later can be sourced — mirrors the forms.
  useEffect(() => {
    captureUtm();
  }, []);

  // Mark the nudge as spent (so it won't reappear this session) the
  // moment the visitor opens the chat by any route.
  useEffect(() => {
    if (!open) return;
    setShowNudge(false);
    track("chat_open");
    try {
      window.sessionStorage.setItem(NUDGE_KEY, "1");
    } catch {
      // ignore
    }
  }, [open]);

  const dismissNudge = useCallback(() => {
    setShowNudge(false);
    try {
      window.sessionStorage.setItem(NUDGE_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  // React to a UI language change. If the chat is still on the
  // greeting (no user turns yet), swap the greeting for the new
  // locale's version. If the conversation is already going, drop in
  // a one-line "switching to <lang>" note from Vanessa so the next
  // streamed reply visibly continues in the new language.
  useEffect(() => {
    if (!hydrated) return;
    if (lastLocaleRef.current === locale) return;
    lastLocaleRef.current = locale;
    setMessages((prev) => {
      const hasUserTurn = prev.some((m) => m.role === "user");
      if (!hasUserTurn) {
        return [{ role: "assistant", content: t.chatGreeting }];
      }
      return [
        ...prev,
        { role: "assistant", content: t.chatLanguageSwitched },
      ];
    });
  }, [locale, hydrated, t.chatGreeting, t.chatLanguageSwitched]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Glide to the bottom instead of jumping a line at a time.
  const follow = useCallback(() => {
    if (followRaf.current) return;
    const step = () => {
      const el = listRef.current;
      if (!el || !stickRef.current) {
        followRaf.current = 0;
        return;
      }
      const target = el.scrollHeight - el.clientHeight;
      const d = target - el.scrollTop;
      if (Math.abs(d) < 1) {
        el.scrollTop = target;
        followRaf.current = 0;
        return;
      }
      el.scrollTop += prefersReducedMotion() ? d : Math.max(1, d * 0.22);
      followRaf.current = requestAnimationFrame(step);
    };
    followRaf.current = requestAnimationFrame(step);
  }, []);

  useLayoutEffect(() => {
    if (stickRef.current) follow();
  }, [messages, loading, replyStarted, follow]);

  useEffect(() => () => cancelAnimationFrame(followRaf.current), []);

  const onListScroll = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const fromBottom = el.scrollHeight - el.clientHeight - el.scrollTop;
    const stick = fromBottom < 48;
    stickRef.current = stick;
    setShowJump(!stick);
  }, []);

  // A wheel or touch from the visitor wins over the glide.
  const onUserScrollIntent = useCallback(() => {
    if (followRaf.current) {
      cancelAnimationFrame(followRaf.current);
      followRaf.current = 0;
    }
  }, []);

  const jumpDown = useCallback(() => {
    stickRef.current = true;
    setShowJump(false);
    follow();
  }, [follow]);

  // Textarea grows with the text, up to a few lines.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    // border-box: add the borders, or the box is 2px short of its text
    // and shows a scrollbar. Scrolling only once it hits the cap.
    el.style.height = "auto";
    const borders = el.offsetHeight - el.clientHeight;
    const full = el.scrollHeight + borders;
    el.style.height = `${Math.min(full, 120)}px`;
    el.style.overflowY = full > 120 ? "auto" : "hidden";
  }, [input, open]);

  // Paints the visible part of the reply into the last bubble, opening
  // the bubble with the first characters (until then the typing dots show).
  const paintReply = useCallback((text: string) => {
    const opened = bubbleOpenRef.current;
    if (!opened && !text) return;
    bubbleOpenRef.current = true;
    if (!opened) setReplyStarted(true);
    setMessages((prev) => {
      if (!opened) return [...prev, { role: "assistant", content: text }];
      const copy = prev.slice(0, -1);
      copy.push({ role: "assistant", content: text });
      return copy;
    });
  }, []);

  const pacer = useMemo(
    () => createStreamPacer((visible) => paintReply(visible), prefersReducedMotion()),
    [paintReply],
  );
  useEffect(() => () => pacer.reset(), [pacer]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback(async (override?: string, voice = false) => {
    const trimmed = (override ?? input).trim();
    if (!trimmed || loading) return;

    const userMsg: Message = voice
      ? { role: "user", content: trimmed, voice: true }
      : { role: "user", content: trimmed };
    const next = [...messages, userMsg];
    setMessages(next);
    if (override === undefined) setInput("");
    setLoading(true);
    setCelebrate(false);
    setMood("thinking");
    stickRef.current = true;
    setShowJump(false);

    // The reply bubble opens with its first characters (see paintReply).
    pacer.reset();
    bubbleOpenRef.current = false;
    setReplyStarted(false);

    let streamed = "";
    let errored = false;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({ role, content })),
          sessionId: getSessionId(),
          locale,
          // Campaign attribution + cookie-banner marketing consent, used
          // server-side when Vanessa captures a lead: utm sources the lead
          // in Telegram/Notion, adConsent gates the CAPI Lead event.
          utm: readUtm(),
          adConsent: readConsent() === "accepted",
        }),
      });

      if (!res.ok || !res.body) {
        errored = true;
      } else {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          // Server sends one JSON object per line — parse complete
          // lines, stash any trailing partial line back into the buffer.
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.trim()) continue;
            let parsed: {
              text?: string;
              replace?: string;
              done?: boolean;
              error?: string;
              action?: string;
              eventId?: string;
              mood?: string;
            };
            try {
              parsed = JSON.parse(line);
            } catch {
              continue;
            }
            if (parsed.error) {
              errored = true;
              continue;
            }
            // Vanessa asked to open the full lead form for the visitor —
            // the #lead hash trigger drives the shared modal lifecycle.
            if (parsed.action === "open_form") {
              window.location.hash = "#lead";
              continue;
            }
            // Vanessa captured the visitor's contact mid-conversation —
            // count it as a lead conversion (track() forwards it to the
            // Meta Pixel as a standard "Lead" event).
            if (parsed.action === "lead_captured") {
              track("chat_lead_captured", undefined, parsed.eventId);
              setCelebrate(true);
              setMood("happy");
              continue;
            }
            if (isVanessaMood(parsed.mood)) {
              setMood(parsed.mood);
              continue;
            }
            // The server's leak guard swapped the reply for a safe one.
            if (parsed.replace) {
              streamed = parsed.replace;
              pacer.replace(parsed.replace);
              continue;
            }
            if (parsed.text) {
              // The pacer reveals it evenly, whatever size the chunk was.
              streamed += parsed.text;
              pacer.push(parsed.text);
            }
          }
        }
      }
    } catch {
      errored = true;
    }

    if (errored || streamed.length === 0) {
      setMood("neutral");
      const fallback = streamed.length === 0 ? t.chatError : t.chatFallback;
      pacer.reset();
      const opened = bubbleOpenRef.current;
      bubbleOpenRef.current = true;
      setMessages((prev) =>
        opened
          ? [...prev.slice(0, -1), { role: "assistant", content: fallback }]
          : [...prev, { role: "assistant", content: fallback }],
      );
    } else {
      // Let the reply finish flowing before the input unlocks.
      await pacer.drain();
    }

    setReplyStarted(true);
    setLoading(false);
    inputRef.current?.focus();
    // Depend on the full `t` object instead of cherry-picked fields:
    // the dictionary returned by `useT()` is a stable reference per
    // locale, but cherry-picking creates dependency holes if the
    // strings used inside `send` ever expand.
  }, [input, loading, messages, locale, t, pacer]);

  // Voice: tick the clock while recording, stop on its own at the limit.
  const sendRef = useRef(send);
  useEffect(() => {
    sendRef.current = send;
  }, [send]);
  const sendVoice = useCallback(() => {
    finishDictation((text) => void sendRef.current(text, true));
  }, [finishDictation]);

  useEffect(() => {
    if (!listening) return;
    const id = window.setInterval(() => {
      const ms = Date.now() - startedAt;
      setClock(ms);
      if (ms >= MAX_VOICE_MS) sendVoice();
    }, 250);
    return () => window.clearInterval(id);
  }, [listening, startedAt, sendVoice]);

  const startVoice = useCallback(() => {
    if (loading) return;
    setClock(0);
    startDictation();
  }, [startDictation, loading]);

  // A refused or failed microphone shows a short hint for a few seconds.
  useEffect(() => {
    if (!voiceError) return;
    const id = window.setTimeout(clearVoiceError, 5000);
    return () => window.clearTimeout(id);
  }, [voiceError, clearVoiceError]);

  // Closing the chat drops an unfinished recording.
  useEffect(() => {
    if (!open && listening) cancelDictation();
  }, [open, listening, cancelDictation]);

  useEffect(() => {
    if (!open || !hydrated || loading || !pendingPrompt) return;
    const prompt = pendingPrompt;
    setPendingPrompt(null);
    void send(prompt);
  }, [open, hydrated, loading, pendingPrompt, send]);

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };

  // Show the quick-prompt chips only on a fresh chat — once the
  // conversation has any user turn, they get out of the way.
  const showSuggestions =
    !loading && messages.every((m) => m.role !== "user");
  const suggestions = [
    t.chatSuggestPricing,
    t.chatSuggestCases,
    t.chatSuggestGrowth,
    t.chatSuggestBot,
  ];

  return (
    <div className={styles.widget}>
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.panel}
            // Native wheel/trackpad scroll inside the chat (see SmoothScroll).
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className={styles.header}>
              <div className={styles.avatar}>
                <VanessaMoodFace mood={mood} title={t.chatAlt} />
              </div>
              <div className={styles.meta}>
                <span className={styles.name}>{t.chatName}</span>
                <span className={styles.status} aria-live="off">
                  <span className={`${styles.statusDot} ${loading || listening ? styles.statusBusy : ""}`} />
                  {listening ? t.chatListening : loading ? t.chatTyping : t.chatStatus}
                </span>
              </div>
              <button
                className={styles.closeBtn}
                onClick={() => setOpen(false)}
                aria-label={t.chatClose}
                type="button"
              >
                ×
              </button>
            </div>

            {/* The visual list is NOT a live region — streaming would
                flood a screen reader token-by-token. A dedicated polite
                announcer below reads the finished reply once. */}
            <div
              ref={listRef}
              className={styles.messages}
              aria-busy={loading}
              onScroll={onListScroll}
              onWheel={onUserScrollIntent}
              onTouchMove={onUserScrollIntent}
            >
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => {
                  const streaming = loading && i === messages.length - 1 && msg.role === "assistant";
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.7 }}
                      style={{ transformOrigin: msg.role === "user" ? "100% 100%" : "0% 100%" }}
                      className={`${styles.bubble} ${
                        msg.role === "user" ? styles.userBubble : styles.botBubble
                      }`}
                    >
                      {msg.voice && (
                        <span className={styles.voiceTag} aria-label={t.chatVoiceSent}>
                          <MicIcon />
                        </span>
                      )}
                      {renderRich(msg.content)}
                      {streaming && <span className={styles.caret} aria-hidden="true" />}
                    </motion.div>
                  );
                })}
                {loading && !replyStarted && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={styles.typing}
                    role="status"
                    aria-label={t.chatStatus}
                  >
                    <VanessaPose pose="thinking" alt="" height={170} className={`${styles.pose} ${styles.poseThinking}`} />
                    <span className={styles.dots}>
                      <span className={styles.typingDot} />
                      <span className={styles.typingDot} />
                      <span className={styles.typingDot} />
                    </span>
                  </motion.div>
                )}
                {celebrate && !loading && (
                  <motion.div
                    key="celebrate"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={styles.celebrate}
                  >
                    <VanessaPose pose="happy" alt={t.chatAlt} height={210} className={`${styles.pose} ${styles.poseHappy}`} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {showJump && (
                <motion.button
                  key="jump"
                  type="button"
                  className={styles.jump}
                  onClick={jumpDown}
                  aria-label={t.chatScrollDown}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                >
                  ↓
                </motion.button>
              )}
            </AnimatePresence>

            {/* Screen-reader announcer: reads the latest assistant reply
                once it finishes streaming (loading flips false), instead
                of every streamed token. */}
            <p
              aria-live="polite"
              style={{
                position: "absolute",
                width: 1,
                height: 1,
                margin: -1,
                padding: 0,
                overflow: "hidden",
                clip: "rect(0 0 0 0)",
                whiteSpace: "nowrap",
                border: 0,
              }}
            >
              {!loading &&
              messages.length > 0 &&
              messages[messages.length - 1].role === "assistant"
                ? messages[messages.length - 1].content
                : ""}
            </p>

            {showSuggestions && (
              <div className={styles.suggestions} aria-label={t.chatSuggestAria}>
                {suggestions.map((label) => (
                  <button
                    key={label}
                    type="button"
                    className={styles.suggestion}
                    onClick={() => send(label)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            {voiceError && (
              <p className={styles.voiceHint} role="status">
                {voiceError === "denied" ? t.chatVoiceDenied : t.chatVoiceFailed}
              </p>
            )}

            {listening ? (
              <div className={`${styles.inputRow} ${styles.recordRow}`}>
                <button
                  className={styles.iconBtn}
                  onClick={cancelDictation}
                  aria-label={t.chatVoiceCancel}
                  type="button"
                >
                  ×
                </button>
                <div className={styles.recording} role="status">
                  <span className={styles.recDot} aria-hidden="true" />
                  <span className={styles.recClock}>{formatClock(clock)}</span>
                  <span className={styles.recText}>
                    {transcript || <span className={styles.recPh}>{t.chatListening}</span>}
                  </span>
                </div>
                <button
                  className={styles.sendBtn}
                  onClick={sendVoice}
                  aria-label={t.chatSend}
                  type="button"
                >
                  <SendIcon />
                </button>
              </div>
            ) : (
              <div className={styles.inputRow}>
                <textarea
                  ref={inputRef}
                  className={styles.input}
                  value={input}
                  rows={1}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder={t.chatPh}
                  maxLength={2000}
                  aria-label={t.chatMessage}
                />
                {voiceSupported && !input.trim() ? (
                  <button
                    className={`${styles.sendBtn} ${styles.micBtn}`}
                    onClick={startVoice}
                    disabled={loading}
                    aria-label={t.chatVoice}
                    title={t.chatVoice}
                    type="button"
                  >
                    <MicIcon />
                  </button>
                ) : (
                  <button
                    className={styles.sendBtn}
                    onClick={() => send()}
                    disabled={loading || !input.trim()}
                    aria-label={t.chatSend}
                    type="button"
                  >
                    <SendIcon />
                  </button>
                )}
              </div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showNudge && !open && (
          <motion.div
            key="nudge"
            className={styles.nudge}
            role="button"
            tabIndex={0}
            onClick={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(true);
              }
            }}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <button
              className={styles.nudgeClose}
              onClick={(e) => {
                e.stopPropagation();
                dismissNudge();
              }}
              aria-label={t.chatClose}
              type="button"
            >
              ×
            </button>
            <span className={styles.nudgeText}>{t.chatNudge}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className={`${styles.toggle} ${open ? styles.toggleOpen : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.chatClose : t.chatOpen}
        type="button"
      >
        <VanessaAvatar
          className={styles.toggleImg}
          animated
          paused={open}
          nodKey={opens}
        />
        <span className={styles.toggleDot} />
      </button>
    </div>
  );
}
