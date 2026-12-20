"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Voice messages in the chat: the browser's own speech recognition turns
// speech into text while the visitor talks, and the text is sent as an
// ordinary message. No audio reaches our server. Browsers without the
// API (Firefox) simply don't show the mic button.

type RecognitionResult = { isFinal: boolean; 0: { transcript: string } };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };
type RecognitionError = { error: string };

type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: RecognitionError) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type RecognitionCtor = new () => Recognition;

const LANG: Record<string, string> = { en: "en-US", ru: "ru-RU", uk: "uk-UA" };

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export type DictationError = "denied" | "failed" | null;

export function useDictation(locale: string) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<DictationError>(null);
  const [startedAt, setStartedAt] = useState(0);
  const recRef = useRef<Recognition | null>(null);
  const finalRef = useRef("");
  const interimRef = useRef("");
  // What to do with the text once recognition has fully stopped.
  const onDoneRef = useRef<((text: string) => void) | null>(null);

  useEffect(() => {
    setSupported(recognitionCtor() !== null);
    return () => recRef.current?.abort();
  }, []);

  const start = useCallback(() => {
    const Ctor = recognitionCtor();
    if (!Ctor || recRef.current) return;
    const rec = new Ctor();
    rec.lang = LANG[locale] ?? "en-US";
    rec.continuous = true;
    rec.interimResults = true;
    finalRef.current = "";
    interimRef.current = "";
    onDoneRef.current = null;
    setTranscript("");
    setError(null);

    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalRef.current += r[0].transcript;
        else interim += r[0].transcript;
      }
      interimRef.current = interim;
      setTranscript((finalRef.current + interim).replace(/\s+/g, " ").trimStart());
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") setError("denied");
      else if (e.error !== "no-speech" && e.error !== "aborted") setError("failed");
    };
    rec.onend = () => {
      recRef.current = null;
      setListening(false);
      const text = (finalRef.current + " " + interimRef.current).replace(/\s+/g, " ").trim();
      const done = onDoneRef.current;
      onDoneRef.current = null;
      if (done && text) done(text);
    };

    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
      setStartedAt(Date.now());
    } catch {
      recRef.current = null;
      setError("failed");
    }
  }, [locale]);

  /** Stop listening and hand the recognised text to `onText`. */
  const finish = useCallback((onText: (text: string) => void) => {
    if (!recRef.current) return;
    onDoneRef.current = onText;
    recRef.current.stop();
  }, []);

  /** Stop listening and drop whatever was said. */
  const cancel = useCallback(() => {
    onDoneRef.current = null;
    recRef.current?.abort();
    setTranscript("");
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { supported, listening, transcript, error, startedAt, start, finish, cancel, clearError };
}
