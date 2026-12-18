"use client";

import Reveal from "@/components/ui/Reveal";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionWatermark from "@/components/decor/SectionWatermark";
import { useCallback, useState } from "react";
import { CASES, type CaseStatus } from "@/data/cases";
import { CASE_CARDS } from "@/data/caseCards";
import {
  SHOW_DEMO_CASE,
  demoSheet,
  sheetFromCase,
  type CaseSheet,
} from "@/data/caseSheet";
import { useT } from "@/i18n/context";
import CaseCard from "@/components/sections/cases/CaseCard";
import PlaceholderCard from "@/components/sections/cases/PlaceholderCard";
import CaseCarousel from "@/components/sections/cases/CaseCarousel";
import CaseSheetModal from "@/components/sections/cases/CaseSheetModal";
import styles from "@/components/sections/Cases.module.css";

type Props = {
  /** /cases opens with this section, so its title is the page's h1. */
  titleAs?: "h1" | "h2";
};

export default function Cases({ titleAs: Title = "h2" }: Props) {
  const { t, locale, localePath } = useT();

  const statusLabel: Record<CaseStatus, string> = {
    live: t.casesStatusLive,
    progress: t.casesStatusProgress,
    soon: t.casesStatusSoon,
  };

  const sheets: CaseSheet[] = Object.entries(CASE_CARDS).flatMap(([id, copy]) => {
    const item = CASES.find((c) => c.id === id);
    return item ? [sheetFromCase(item, copy, locale, localePath(`/cases/${id}`))] : [];
  });
  if (SHOW_DEMO_CASE) sheets.unshift(demoSheet(locale));

  // The opened case and the layout id of the card it grew from.
  const [open, setOpen] = useState<{ sheet: CaseSheet; layoutId: string } | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const cardLabels = (sheet: CaseSheet) => ({
    status: statusLabel[sheet.status],
    problem: t.casesProblem,
    solution: t.casesSolution,
    open: t.casesOpen,
    demo: t.casesDemo,
    video: t.casesVideo,
  });

  // The "your project" card closes the loop.
  const slideCount = sheets.length + 1;

  return (
    <section id="cases" className={styles.section}>
      <SectionWatermark
        text={t.navCases.toLowerCase()}
        number="/ 04"
        position="left"
      />

      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Reveal>
            <span className="eyebrow">{t.casesEyebrow}</span>
          </Reveal>
          <Title className={styles.title}>
            <AnimatedText
              words={[
                t.casesTitle1,
                { text: t.casesTitle2, className: styles.titleItalic },
                t.casesTitle3,
              ]}
            />
          </Title>
        </div>
        <div className={styles.headerRight}>
          <Reveal delay={0.15}>
            <p className={styles.lead}>{t.casesLead}</p>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <CaseCarousel
          count={slideCount}
          label={t.casesCarousel}
          prevLabel={t.casesPrev}
          nextLabel={t.casesNext}
          initialIndex={0}
          paused={open !== null}
          renderSlide={(i, copy) => {
            if (i === sheets.length) {
              return (
                <PlaceholderCard
                  href="#lead"
                  title={t.casesPlaceholderTitle}
                  summary={t.casesPlaceholderSummary}
                  ctaLabel={t.casesPlaceholderCta}
                />
              );
            }
            const sheet = sheets[i];
            const layoutId = `case-${sheet.id}-${copy}`;
            return (
              <CaseCard
                sheet={sheet}
                labels={cardLabels(sheet)}
                layoutId={layoutId}
                onOpen={() => setOpen({ sheet, layoutId })}
              />
            );
          }}
        />
      </Reveal>

      <CaseSheetModal
        sheet={open?.sheet ?? null}
        layoutId={open?.layoutId ?? null}
        onClose={close}
        labels={{
          status: open ? statusLabel[open.sheet.status] : "",
          problem: t.casesProblem,
          solution: t.casesSolution,
          results: t.caseSheetResults,
          steps: t.caseSheetSteps,
          stack: t.caseSheetStack,
          full: t.caseSheetFull,
          discuss: t.caseSheetDiscuss,
          close: t.caseSheetClose,
          demo: t.casesDemo,
          demoNote: t.caseSheetDemoNote,
          outcome: t.casesOutcome,
          video: t.caseSheetVideo,
          videoSoon: t.caseSheetVideoSoon,
          reviewShots: t.caseSheetReviewShots,
          shots: t.caseSheetShots,
          shotSoon: t.caseSheetShotSoon,
          zoom: t.caseSheetZoom,
          visit: t.caseSheetVisit,
        }}
      />
    </section>
  );
}
