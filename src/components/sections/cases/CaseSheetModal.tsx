"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { CaseSheet } from "@/data/caseSheet";
import styles from "@/components/sections/cases/CaseSheetModal.module.css";

export type CaseSheetLabels = {
  status: string;
  problem: string;
  solution: string;
  results: string;
  steps: string;
  stack: string;
  full: string;
  discuss: string;
  close: string;
  demo: string;
  demoNote: string;
  outcome: string;
  video: string;
  videoSoon: string;
};

type Props = {
  sheet: CaseSheet | null;
  layoutId: string | null;
  labels: CaseSheetLabels;
  onClose: () => void;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The opened case: the card grows into a full sheet (shared layoutId),
 * then its content rises in. Problem and solution stay on top as on the
 * card; results, steps and stack follow. Escape, the backdrop and the ×
 * close it; the page behind is locked while it is open.
 */
export default function CaseSheetModal({ sheet, layoutId, labels, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = Boolean(sheet && layoutId);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const rise = (i: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0, transition: { delay: 0.18 + i * 0.06, duration: 0.5, ease: EASE } },
    exit: { opacity: 0, transition: { duration: 0.12 } },
  });

  return createPortal(
    <AnimatePresence>
      {open && sheet && layoutId && (
        <div className={styles.root} key="case-sheet">
          <motion.div
            className={styles.backdrop}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            layoutId={layoutId}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-sheet-title"
            transition={{ duration: 0.55, ease: EASE }}
            data-lenis-prevent
          >
            <div className={styles.scroll}>
              <motion.header className={styles.head} {...rise(0)}>
                <div className={styles.meta}>
                  <span className={styles.kind}>{sheet.kind}</span>
                  <span className={styles.dotSep} aria-hidden="true" />
                  <span className={styles.region}>{sheet.regionLabel}</span>
                  <span className={`${styles.status} ${styles[`status_${sheet.status}`]}`}>
                    <span className={styles.statusDot} />
                    {labels.status}
                  </span>
                  {sheet.demo && <span className={styles.demoBadge}>{labels.demo}</span>}
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  className={styles.close}
                  onClick={onClose}
                  aria-label={labels.close}
                >
                  <span aria-hidden="true">×</span>
                </button>
              </motion.header>

              <motion.h2 id="case-sheet-title" className={styles.title} {...rise(1)}>
                {sheet.title}
              </motion.h2>

              {sheet.demo && (
                <motion.p className={styles.demoNote} {...rise(1)}>
                  {labels.demoNote}
                </motion.p>
              )}

              <motion.div className={styles.flow} {...rise(2)}>
                <div className={`${styles.flowCard} ${styles.problem}`}>
                  <span className={styles.flowLabel}>{labels.problem}</span>
                  <p>{sheet.problem}</p>
                </div>
                <span className={styles.flowArrow} aria-hidden="true">
                  →
                </span>
                <div className={`${styles.flowCard} ${styles.solution}`}>
                  <span className={styles.flowLabel}>{labels.solution}</span>
                  <p>{sheet.solution}</p>
                </div>
                <span className={styles.flowArrow} aria-hidden="true">
                  →
                </span>
                <div className={`${styles.flowCard} ${styles.outcomeCard}`}>
                  <span className={styles.flowLabel}>{labels.outcome}</span>
                  <p>{sheet.outcome}</p>
                </div>
              </motion.div>

              {(sheet.metrics.length > 0 || sheet.result) && (
                <motion.section className={styles.block} {...rise(3)}>
                  <h3 className={styles.blockTitle}>{labels.results}</h3>
                  <div className={styles.metrics}>
                    {(sheet.metrics.length > 0 ? sheet.metrics : [sheet.result!]).map((m, i) => (
                      <div key={i} className={styles.metric} data-lead={i === 0 ? "true" : undefined}>
                        <span className={styles.metricValue}>{m.value}</span>
                        <span className={styles.metricLabel}>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </motion.section>
              )}

              {sheet.video && (
                <motion.section className={styles.block} {...rise(4)}>
                  <h3 className={styles.blockTitle}>{labels.video}</h3>
                  <div className={styles.video}>
                    {sheet.video.src ? (
                      <video
                        className={styles.videoFrame}
                        src={sheet.video.src}
                        poster={sheet.video.poster}
                        controls
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <div className={`${styles.videoFrame} ${styles.videoEmpty}`}>
                        <span className={styles.videoPlay} aria-hidden="true" />
                        <span>{labels.videoSoon}</span>
                      </div>
                    )}
                    <div className={styles.videoText}>
                      {sheet.video.quote && (
                        <p className={styles.videoQuote}>{sheet.video.quote}</p>
                      )}
                      <span className={styles.videoAuthor}>{sheet.video.author}</span>
                    </div>
                  </div>
                </motion.section>
              )}

              {sheet.steps.length > 0 && (
                <motion.section className={styles.block} {...rise(4)}>
                  <h3 className={styles.blockTitle}>{labels.steps}</h3>
                  <ol className={styles.steps}>
                    {sheet.steps.map((s, i) => (
                      <li key={i} className={styles.step}>
                        <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                        <p>{s}</p>
                      </li>
                    ))}
                  </ol>
                </motion.section>
              )}

              {sheet.stack.length > 0 && (
                <motion.section className={styles.block} {...rise(5)}>
                  <h3 className={styles.blockTitle}>{labels.stack}</h3>
                  <ul className={styles.stack}>
                    {sheet.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </motion.section>
              )}

              <motion.footer className={styles.foot} {...rise(6)}>
                <a href="#lead" className={styles.primary} onClick={onClose}>
                  {labels.discuss}
                  <span aria-hidden="true">→</span>
                </a>
                {sheet.href && (
                  <Link href={sheet.href} className={styles.secondary}>
                    {labels.full}
                    <span aria-hidden="true">↗</span>
                  </Link>
                )}
              </motion.footer>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
