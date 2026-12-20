"use client";

import Link from "next/link";
import { useT } from "@/i18n/context";
import PageCrumbs from "@/components/chrome/PageCrumbs";
import SectionDivider from "@/components/decor/SectionDivider";
import VanessaDay from "@/components/vanessa/VanessaDay";
import { VanessaPose } from "@/components/vanessa/VanessaPicture";
import { VANESSA_DAY_COPY, VANESSA_PAGE as P, openVanessaChat } from "@/data/vanessa";
import styles from "./vanessa.module.css";

export default function VanessaClient() {
  const { locale, localePath } = useT();

  return (
    <main id="main-content">
      <PageCrumbs current="Vanessa" />

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className="eyebrow">{P.eyebrow[locale]}</span>
          <h1 className={styles.title}>{P.title[locale]}</h1>
          <p className={styles.lead}>{P.lead[locale]}</p>
          <button type="button" className={styles.primary} onClick={() => openVanessaChat()}>
            {VANESSA_DAY_COPY.talk[locale]} <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className={styles.heroFigure}>
          <span className={styles.glow} aria-hidden="true" />
          <VanessaPose pose="happy" alt={P.heroAlt[locale]} height={620} className={styles.heroPose} eager />
        </div>
      </section>

      <section className={styles.block} aria-labelledby="vanessa-passport">
        <h2 id="vanessa-passport" className={styles.h2}>
          {P.passportTitle[locale]}
        </h2>
        <dl className={styles.passport}>
          {P.passport.map((row) => (
            <div key={row.label.en} className={styles.row}>
              <dt>{row.label[locale]}</dt>
              <dd>{row.value[locale]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.block} aria-labelledby="vanessa-moods">
        <h2 id="vanessa-moods" className={styles.h2}>
          {P.moodsTitle[locale]}
        </h2>
        <ul className={styles.moods}>
          {P.moods.map((m) => (
            <li key={m.pose} className={styles.mood}>
              <VanessaPose pose={m.pose} alt={m.caption[locale]} height={300} className={styles.moodPose} />
              <span className={styles.caption}>{m.caption[locale]}</span>
            </li>
          ))}
        </ul>
      </section>

      <SectionDivider label={VANESSA_DAY_COPY.eyebrow[locale]} />
      <VanessaDay withMoreLink={false} />

      <section className={styles.block}>
        <div className={styles.bridge}>
          <div>
            <h2 className={styles.h2}>{P.bridgeTitle[locale]}</h2>
            <p className={styles.text}>{P.bridgeText[locale]}</p>
          </div>
          <Link href={localePath("/services/ai-chatbots")} className={styles.secondary}>
            {P.bridgeCta[locale]} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className={styles.block} aria-labelledby="vanessa-ask">
        <h2 id="vanessa-ask" className={styles.h2}>
          {P.askTitle[locale]}
        </h2>
        <div className={styles.asks}>
          {P.asks.map((q) => (
            <button key={q.en} type="button" className={styles.ask} onClick={() => openVanessaChat(q[locale])}>
              {q[locale]}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
