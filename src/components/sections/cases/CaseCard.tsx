"use client";

import { motion } from "framer-motion";
import type { CaseSheet } from "@/data/caseSheet";
import styles from "@/components/sections/Cases.module.css";

export type CaseCardLabels = {
  status: string;
  problem: string;
  solution: string;
  outcome: string;
  open: string;
  demo: string;
  video: string;
};

type Props = {
  sheet: CaseSheet;
  labels: CaseCardLabels;
  /** Shared with the opened sheet so the card grows into it. */
  layoutId: string;
  onOpen: () => void;
};

/**
 * One tile on the case shelf: problem → solution → result (the pain gone,
 * plus up to three figures).
 * Clicking it opens the full sheet (CaseSheetModal) in place.
 */
export default function CaseCard({ sheet, labels, layoutId, onOpen }: Props) {
  return (
    <motion.button
      type="button"
      layoutId={layoutId}
      className={`${styles.card} ${styles.cardLink}`}
      onClick={onOpen}
      aria-haspopup="dialog"
    >
      <div className={styles.cardTop}>
        <span className={styles.tag}>{sheet.kind}</span>
        <span className={styles.cardTopRight}>
          {sheet.video && (
            <span className={styles.videoChip}>
              <span className={styles.videoPlay} aria-hidden="true" />
              {labels.video}
            </span>
          )}
          {sheet.demo && <span className={styles.demoBadge}>{labels.demo}</span>}
          <span className={`${styles.status} ${styles[`status_${sheet.status}`]}`}>
            <span className={styles.statusDot} />
            {labels.status}
          </span>
        </span>
      </div>

      <h3 className={styles.cardTitle}>{sheet.title}</h3>

      <div className={styles.flow}>
        <div className={`${styles.flowStep} ${styles.flowProblem}`}>
          <span className={styles.flowLabel}>{labels.problem}</span>
          <p className={styles.flowText}>{sheet.problem}</p>
        </div>
        <span className={styles.flowArrow} aria-hidden="true">
          ↓
        </span>
        <div className={`${styles.flowStep} ${styles.flowSolution}`}>
          <span className={styles.flowLabel}>{labels.solution}</span>
          <p className={styles.flowText}>{sheet.solution}</p>
        </div>
      </div>

      <div className={styles.outcome}>
        <span className={styles.flowLabel}>{labels.outcome}</span>
        <p className={styles.outcomeText}>{sheet.outcome}</p>
        <div className={styles.figures}>
          {(sheet.metrics.length > 0 ? sheet.metrics.slice(0, 3) : sheet.result ? [sheet.result] : []).map((m, i) => (
            <div key={i} className={styles.figure}>
              <span className={styles.figureValue}>{m.value}</span>
              <span className={styles.figureLabel}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.cta}>
        <span>{labels.open}</span>
        <span className={styles.location}>{sheet.regionLabel}</span>
        <span className={styles.ctaArrow} aria-hidden="true">
          +
        </span>
      </div>
    </motion.button>
  );
}
