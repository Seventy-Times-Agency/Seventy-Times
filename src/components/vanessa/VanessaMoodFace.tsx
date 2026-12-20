"use client";

import { VANESSA_MOODS, type VanessaMood } from "@/lib/vanessaMood";
import styles from "@/components/vanessa/VanessaMoodFace.module.css";

/**
 * Vanessa's round face in the chat header. All mood portraits are stacked
 * (7 small files) and the current one fades in, so a change is instant.
 */
export default function VanessaMoodFace({ mood, title }: { mood: VanessaMood; title: string }) {
  return (
    <span className={styles.face} role="img" aria-label={title} data-mood={mood}>
      {VANESSA_MOODS.map((m) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={m}
          src={`/vanessa/moods/${m}.webp`}
          alt=""
          width={256}
          height={256}
          decoding="async"
          className={`${styles.layer} ${m === mood ? styles.on : ""}`}
        />
      ))}
    </span>
  );
}
