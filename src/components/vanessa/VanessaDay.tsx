"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/i18n/context";
import { VANESSA_DAY, VANESSA_DAY_COPY as C, openVanessaChat } from "@/data/vanessa";
import { VanessaScene } from "@/components/vanessa/VanessaPicture";
import styles from "@/components/vanessa/VanessaDay.module.css";

type Props = {
  /** Show the "Meet her" link to /vanessa (off on /vanessa itself). */
  withMoreLink?: boolean;
};

/**
 * "Vanessa's day": a scroll story. On desktop the office scene stays pinned
 * on the left and crossfades as the time cards on the right pass the middle
 * of the screen; on phones every card carries its own picture.
 */
export default function VanessaDay({ withMoreLink = true }: Props) {
  const { locale, localePath } = useT();
  const [active, setActive] = useState(0);
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of cards.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  const last = VANESSA_DAY.length - 1;
  const shown = Math.min(active, last);

  return (
    <section id="vanessa-day" className={styles.section} aria-labelledby="vanessa-day-title">
      <header className={styles.head}>
        <span className="eyebrow">{C.eyebrow[locale]}</span>
        <h2 id="vanessa-day-title" className={styles.title}>
          {C.title[locale]}
        </h2>
        <p className={styles.lead}>{C.lead[locale]}</p>
      </header>

      <div className={styles.grid}>
        <div className={styles.stage} aria-hidden="true">
          <div className={styles.frame}>
            {VANESSA_DAY.map((s, i) => (
              <VanessaScene
                key={s.key}
                scene={s.key}
                alt=""
                sizes="(min-width: 1024px) 44vw, 1px"
                className={`${styles.layer} ${i === shown ? styles.on : ""}`}
              />
            ))}
            <span className={styles.clock}>{VANESSA_DAY[shown].time}</span>
          </div>
        </div>

        <ol className={styles.cards}>
          {VANESSA_DAY.map((s, i) => (
            <li
              key={s.key}
              ref={(el) => {
                cards.current[i] = el;
              }}
              data-i={i}
              className={`${styles.card} ${i === active ? styles.cardOn : ""}`}
            >
              <VanessaScene
                scene={s.key}
                alt={s.alt[locale]}
                sizes="(min-width: 1024px) 1px, (min-width: 640px) 560px, 92vw"
                className={styles.mobilePic}
              />
              <div className={styles.cardHead}>
                <span className={styles.time}>{s.time}</span>
                <h3 className={styles.cardTitle}>{s.title[locale]}</h3>
              </div>
              <div className={styles.chat}>
                {s.lines.map((l, j) => {
                  const showName = j === 0 || s.lines[j - 1].who !== l.who;
                  const name = l.who === "vanessa" ? C.vanessa : l.name;
                  return (
                    <div key={j} className={`${styles.line} ${styles[l.who]}`}>
                      {showName && name && <span className={styles.name}>{name[locale]}</span>}
                      <p className={styles.bubble}>{l.text[locale]}</p>
                    </div>
                  );
                })}
              </div>
            </li>
          ))}

          <li
            ref={(el) => {
              cards.current[VANESSA_DAY.length] = el;
            }}
            data-i={VANESSA_DAY.length}
            className={`${styles.card} ${styles.finale}`}
          >
            <p className={styles.finaleText}>{C.finale[locale]}</p>
            <div className={styles.actions}>
              <button type="button" className={styles.primary} onClick={() => openVanessaChat()}>
                {C.talk[locale]} <span aria-hidden="true">→</span>
              </button>
              {withMoreLink && (
                <Link href={localePath("/vanessa")} className={styles.secondary}>
                  {C.more[locale]}
                </Link>
              )}
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
