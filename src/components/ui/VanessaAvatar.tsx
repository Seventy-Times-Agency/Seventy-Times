"use client";

import { useEffect, useRef } from "react";
import styles from "@/components/ui/VanessaAvatar.module.css";

type Props = {
  className?: string;
  /** Spoken name; omit where the avatar sits inside a labelled button. */
  title?: string;
  /**
   * Live avatar for the chat button: blinks every 4-6 s and waves once
   * a minute. Without it the avatar is a still portrait.
   */
  animated?: boolean;
  /** Holds the blink and the wave, e.g. while the chat panel is open. */
  paused?: boolean;
  /** Change this value to make her nod once (the chat just opened). */
  nodKey?: number;
};

const WAVE_EVERY_MS = 60_000;
const FIRST_WAVE_MS = 4_000;

/**
 * Vanessa, the site's AI assistant. An illustrated character, never a
 * photo: she is an AI. Assets live in /public/vanessa.
 */
export default function VanessaAvatar({
  className,
  title,
  animated = false,
  paused = false,
  nodKey,
}: Props) {
  const bodyRef = useRef<HTMLSpanElement>(null);
  const blinkRef = useRef<HTMLVideoElement>(null);
  const waveRef = useRef<HTMLVideoElement>(null);
  const busyRef = useRef<"" | "blink" | "wave">("");
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (!animated) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const play = (kind: "blink" | "wave") => {
      if (reduce.matches || pausedRef.current || document.hidden) return;
      if (busyRef.current === "wave") return;
      const v = kind === "wave" ? waveRef.current : blinkRef.current;
      if (!v) return;
      busyRef.current = kind;
      v.currentTime = 0;
      // Show the clip only once a frame is actually painted, so the
      // static portrait underneath never flashes or pops.
      v.onplaying = () => v.classList.add(styles.on);
      v.onended = () => {
        // The last frame matches the still portrait: fade out softly.
        v.classList.remove(styles.on);
        busyRef.current = "";
      };
      v.play().catch(() => {
        busyRef.current = "";
      });
    };

    let blinkTimer: number;
    const blink = () => {
      play("blink");
      blinkTimer = window.setTimeout(blink, 4000 + Math.random() * 2000);
    };
    blinkTimer = window.setTimeout(blink, 1500 + Math.random() * 2000);
    const firstWave = window.setTimeout(() => play("wave"), FIRST_WAVE_MS);
    const waveTimer = window.setInterval(() => play("wave"), WAVE_EVERY_MS);

    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(firstWave);
      window.clearInterval(waveTimer);
    };
  }, [animated]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!animated || !nodKey || !el) return;
    el.classList.remove(styles.nod);
    void el.offsetWidth;
    el.classList.add(styles.nod);
  }, [animated, nodKey]);

  const label = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };

  if (!animated) {
    return (
      <span className={`${styles.avatar}${className ? ` ${className}` : ""}`} {...label}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/vanessa/avatar-header.webp" alt="" width={256} height={256} />
      </span>
    );
  }

  return (
    <span
      className={`${styles.avatar} ${styles.live}${className ? ` ${className}` : ""}`}
      {...label}
    >
      <span ref={bodyRef} className={styles.body}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/vanessa/avatar.webp" alt="" width={256} height={256} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.smile} src="/vanessa/avatar-smile.webp" alt="" width={256} height={256} />
        <video ref={blinkRef} muted playsInline preload="auto">
          <source src="/vanessa/blink.webm" type="video/webm" />
          <source src="/vanessa/blink.mp4" type="video/mp4" />
        </video>
        <video ref={waveRef} muted playsInline preload="auto">
          <source src="/vanessa/wave.webm" type="video/webm" />
          <source src="/vanessa/wave.mp4" type="video/mp4" />
        </video>
      </span>
    </span>
  );
}
