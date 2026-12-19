"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "@/i18n/context";
import { isPlausibleContact } from "@/lib/contactValidation";
import {
  clearLeadDraft,
  readLeadDraft,
  writeLeadDraft,
  type LeadBudget,
  type LeadChannel,
  type LeadPackage,
  LEAD_PREFILL_EVENT,
} from "@/lib/leadDraft";
import { newEventId, track } from "@/lib/analytics";
import { captureUtm, readUtm } from "@/lib/utm";
import { readConsent } from "@/lib/consent";
import { useHashModal } from "@/components/overlays/forms/useHashModal";
import styles from "@/components/overlays/forms/LeadForm.module.css";

type Status = "idle" | "loading" | "error";
/** contact → the lead is sent; quiz → optional extra answers; done. */
type Phase = "contact" | "quiz" | "done";

const INITIAL = {
  name: "",
  contact: "",
  channel: "" as LeadChannel | "",
  noCalls: false,
  business: "",
  request: "",
  package: "not_sure" as LeadPackage,
  budget: "not_sure" as LeadBudget,
  // Honeypot: a field real users never see. Bots fill every input they find.
  website: "",
};

const QUIZ_STEPS = 2;

/**
 * Global lead-capture modal, opened by the `#lead` hash.
 *
 * Contact first: screen one asks only for a name, a contact and where to
 * reach the visitor. "Send" posts the lead right away (the one conversion:
 * Pixel Lead + CAPI + GA generate_lead). After that an optional two-question
 * quiz (business + interest, budget + task) helps the team prepare; it can
 * be skipped and its answers go to `/api/lead/details` as an addendum to
 * the same request, without firing a second conversion.
 */
export default function LeadForm() {
  const { t, localePath } = useT();
  const [fields, setFields] = useState(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [phase, setPhase] = useState<Phase>("contact");
  const [quizStep, setQuizStep] = useState(0);
  const leadIdRef = useRef("");
  // Step-1 event id, echoed with the quiz so both land on one submission.
  const eventIdRef = useRef("");
  const successTitleRef = useRef<HTMLHeadingElement>(null);
  const phaseRef = useRef<Phase>("contact");
  phaseRef.current = phase;

  // After a sent lead, closing the modal starts the next visit clean.
  const { open, close, dialogRef } = useHashModal("#lead", () => {
    if (phaseRef.current !== "contact") {
      setFields(INITIAL);
      setPhase("contact");
      leadIdRef.current = "";
      eventIdRef.current = "";
    }
    setStatus("idle");
    setError("");
    setQuizStep(0);
  });

  useEffect(() => {
    captureUtm();
  }, []);

  useEffect(() => {
    if (open) track("lead_form_open");
  }, [open]);

  useEffect(() => {
    if (phase === "done") successTitleRef.current?.focus();
  }, [phase]);

  useEffect(() => {
    const draft = readLeadDraft();
    if (draft) setFields((prev) => ({ ...prev, ...draft }));
    setHydrated(true);
  }, []);

  // The stack builder hands over the chosen set as the request text.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const request = (e as CustomEvent<string>).detail;
      setFields((prev) => ({ ...prev, request }));
    };
    window.addEventListener(LEAD_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(LEAD_PREFILL_EVENT, onPrefill);
  }, []);

  // Draft autosave only while the lead is unsent; once it is in, the
  // draft is cleared and the quiz answers are not worth restoring.
  useEffect(() => {
    if (!hydrated || phase !== "contact") return;
    writeLeadDraft({
      name: fields.name,
      contact: fields.contact,
      channel: fields.channel,
      noCalls: fields.noCalls,
      business: fields.business,
      request: fields.request,
      package: fields.package,
      budget: fields.budget,
    });
  }, [hydrated, phase, fields]);

  const setField = (key: "name" | "contact" | "business" | "request" | "website") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFields((prev) => ({ ...prev, [key]: e.target.value }));

  // Radio chips that can be un-picked: a second tap clears the choice.
  const toggleChannel = (value: LeadChannel) =>
    setFields((prev) => ({
      ...prev,
      channel: prev.channel === value ? "" : value,
      noCalls: value === "call" ? false : prev.noCalls,
    }));

  const channelOptions: [LeadChannel, string][] = [
    ["telegram", t.leadChTelegram],
    ["whatsapp", t.leadChWhatsapp],
    ["viber", t.leadChViber],
    ["call", t.leadChCall],
    ["email", t.leadChEmail],
  ];
  const packageOptions: [LeadPackage, string][] = [
    ["not_sure", t.leadPackageNotSure],
    ["ads", t.leadPackageAds],
    ["site", t.leadPackageSite],
    ["ai_bot", t.leadPackageBot],
    ["standalone", t.leadPackageStandalone],
  ];
  const budgetOptions: [LeadBudget, string][] = [
    ["not_sure", t.leadBudgetNotSure],
    ["under_1k", t.leadBudgetUnder1k],
    ["1k_3k", t.leadBudget1k3k],
    ["3k_10k", t.leadBudget3k10k],
    ["10k_plus", t.leadBudget10kPlus],
  ];

  /** Map a failed response to a localized message (never the raw code). */
  const errorMessage = async (res: Response) => {
    let code = "";
    try {
      const data = (await res.json()) as { error?: string };
      code = typeof data.error === "string" ? data.error : "";
    } catch {
      // body wasn't JSON
    }
    if (res.status === 429) return t.leadTooMany;
    if (code === "TOO_LONG") return t.leadTooLong;
    if (code === "NOT_CONFIGURED") return t.leadNotConfigured;
    if (code === "MISSING_FIELDS") return t.leadFillStep1;
    return t.chatFallback;
  };

  const sendContact = useCallback(async () => {
    // Guard against a double tap before the disabled state renders.
    if (status === "loading") return;

    const name = fields.name.trim();
    const contact = fields.contact.trim();
    if (!name || !contact) {
      setError(t.leadFillStep1);
      return;
    }
    if (!isPlausibleContact(contact)) {
      setError(t.leadInvalidContact);
      return;
    }

    setStatus("loading");
    setError("");
    // Shared id for the server CAPI Lead and the browser Pixel → dedup.
    const eventId = newEventId();
    const noCalls = fields.noCalls && fields.channel !== "call";

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          channel: fields.channel || undefined,
          noCalls,
          // Filled when the stack builder handed over a set; else empty.
          request: fields.request.trim(),
          utm: readUtm(),
          eventId,
          adConsent: readConsent() === "accepted",
          website: fields.website,
        }),
      });
      if (!res.ok) throw new Error(await errorMessage(res));

      let leadId = "";
      try {
        const data = (await res.json()) as { leadId?: unknown };
        if (typeof data.leadId === "string") leadId = data.leadId;
      } catch {
        // ok without an id: the quiz is then skipped
      }

      track("lead_submit", { kind: "lead" }, eventId);
      clearLeadDraft();
      leadIdRef.current = leadId;
      eventIdRef.current = eventId;
      setStatus("idle");
      setQuizStep(0);
      setPhase(leadId ? "quiz" : "done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : t.chatError);
    }
    // errorMessage only reads `t`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields, status, t]);

  const sendDetails = useCallback(async () => {
    if (status === "loading") return;
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/lead/details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: leadIdRef.current,
          eventId: eventIdRef.current,
          name: fields.name.trim(),
          contact: fields.contact.trim(),
          business: fields.business.trim(),
          package: fields.package,
          budget: fields.budget,
          request: fields.request.trim(),
          website: fields.website,
        }),
      });
      if (!res.ok) throw new Error(await errorMessage(res));
      setStatus("idle");
      setPhase("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : t.chatError);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields, status, t]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (phase === "contact") {
      sendContact();
    } else if (quizStep < QUIZ_STEPS - 1) {
      setError("");
      setQuizStep((s) => s + 1);
    } else {
      sendDetails();
    }
  };

  const skipQuiz = () => {
    setError("");
    setStatus("idle");
    setPhase("done");
  };

  const quizLabel = t.leadQuizStepLabel
    .replace("{n}", String(quizStep + 1))
    .replace("{total}", String(QUIZ_STEPS));

  const honeypot = (
    <div className={styles.honeypot} aria-hidden="true">
      <label>
        Website
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={setField("website")}
        />
      </label>
    </div>
  );

  const errorBox = error && (
    <div className={styles.error} role="alert">
      {error}
    </div>
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={close}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-form-title"
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeBtn}
              onClick={close}
              aria-label={t.leadCloseAria}
              type="button"
            >
              ×
            </button>

            {phase === "done" ? (
              <div className={styles.success} role="status" aria-live="polite">
                <div className={styles.successIcon}>✓</div>
                <h3
                  className={styles.successTitle}
                  id="lead-form-title"
                  ref={successTitleRef}
                  tabIndex={-1}
                >
                  {t.leadSuccessTitle}
                </h3>
                <p className={styles.successText}>{t.leadSuccessText}</p>
                <button className={styles.successCloseBtn} onClick={close} type="button">
                  {t.leadClose}
                </button>
              </div>
            ) : phase === "contact" ? (
              <>
                <div className={styles.header}>
                  <span className={styles.eyebrow}>{t.leadEyebrow}</span>
                  <h3 className={styles.title} id="lead-form-title">
                    {t.leadTitle}{" "}
                    <span className={styles.titleItalic}>{t.leadTitleAccent}</span>
                  </h3>
                  <p className={styles.subtitle}>{t.leadStep1Sub}</p>
                </div>

                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                  {honeypot}

                  <label className={styles.field}>
                    <span className={styles.label}>{t.leadName}</span>
                    <input
                      className={styles.input}
                      type="text"
                      value={fields.name}
                      onChange={setField("name")}
                      placeholder={t.leadNamePh}
                      maxLength={100}
                      autoComplete="name"
                      required
                      autoFocus
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.label}>{t.leadContact}</span>
                    <input
                      className={styles.input}
                      type="text"
                      value={fields.contact}
                      onChange={setField("contact")}
                      placeholder={t.leadContactPh}
                      maxLength={200}
                      autoComplete="tel"
                      inputMode="text"
                      required
                    />
                  </label>

                  <fieldset className={styles.choice}>
                    <legend className={styles.choiceLegend}>{t.leadChannelLegend}</legend>
                    <div className={styles.chips}>
                      {channelOptions.map(([value, label]) => (
                        <label key={value} className={styles.chip}>
                          <input
                            type="radio"
                            name="lead-channel"
                            value={value}
                            checked={fields.channel === value}
                            onChange={() => undefined}
                            onClick={() => toggleChannel(value)}
                          />
                          <span>{label}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {fields.channel !== "call" && (
                    <label className={styles.toggle}>
                      <input
                        type="checkbox"
                        checked={fields.noCalls}
                        onChange={(e) =>
                          setFields((prev) => ({ ...prev, noCalls: e.target.checked }))
                        }
                      />
                      <span>{t.leadNoCalls}</span>
                    </label>
                  )}

                  {errorBox}

                  <div className={styles.actions}>
                    <button
                      type="submit"
                      className={styles.submit}
                      disabled={status === "loading"}
                    >
                      {status === "loading" ? (
                        t.leadSubmitting
                      ) : (
                        <>
                          {t.leadSubmit} <span aria-hidden="true">→</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className={styles.agree}>
                    {t.leadAgreePrefix}
                    <Link href={localePath("/privacy")} target="_blank">
                      {t.consentPrivacy}
                    </Link>
                    {t.consentAnd}
                    <Link href={localePath("/terms")} target="_blank">
                      {t.consentTerms}
                    </Link>
                    {t.consentSuffix}
                  </p>
                </form>
              </>
            ) : (
              <>
                <div className={styles.header}>
                  <span className={styles.eyebrow}>{t.leadQuizEyebrow}</span>
                  <h3 className={styles.title} id="lead-form-title">
                    {t.leadQuizTitle}{" "}
                    <span className={styles.titleItalic}>{t.leadQuizTitleAccent}</span>
                  </h3>
                  <p className={styles.subtitle}>{t.leadQuizSub}</p>
                </div>

                <div
                  className={styles.progress}
                  role="progressbar"
                  aria-valuenow={quizStep + 1}
                  aria-valuemin={0}
                  aria-valuemax={QUIZ_STEPS}
                  aria-label={t.leadProgressAria}
                >
                  <div
                    className={styles.progressBar}
                    style={{ width: `${((quizStep + 1) / QUIZ_STEPS) * 100}%` }}
                  />
                </div>

                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                  {honeypot}
                  <span className={styles.choiceLegend}>{quizLabel}</span>

                  {quizStep === 0 ? (
                    <>
                      <label className={styles.field}>
                        <span className={styles.labelVisible}>{t.leadBusiness}</span>
                        <input
                          className={styles.input}
                          type="text"
                          value={fields.business}
                          onChange={setField("business")}
                          placeholder={t.leadBusinessPh}
                          maxLength={500}
                          autoFocus
                        />
                      </label>

                      <fieldset className={styles.choice}>
                        <legend className={styles.choiceLegend}>{t.leadPackage}</legend>
                        <div className={styles.chips}>
                          {packageOptions.map(([value, label]) => (
                            <label key={value} className={styles.chip}>
                              <input
                                type="radio"
                                name="lead-package"
                                value={value}
                                checked={fields.package === value}
                                onChange={() =>
                                  setFields((prev) => ({ ...prev, package: value }))
                                }
                              />
                              <span>{label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </>
                  ) : (
                    <>
                      <fieldset className={styles.choice}>
                        <legend className={styles.choiceLegend}>{t.leadBudget}</legend>
                        <div className={styles.chips}>
                          {budgetOptions.map(([value, label]) => (
                            <label key={value} className={styles.chip}>
                              <input
                                type="radio"
                                name="lead-budget"
                                value={value}
                                checked={fields.budget === value}
                                onChange={() =>
                                  setFields((prev) => ({ ...prev, budget: value }))
                                }
                              />
                              <span>{label}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <label className={styles.field}>
                        <span className={styles.labelVisible}>{t.leadTask}</span>
                        <textarea
                          className={styles.textarea}
                          value={fields.request}
                          onChange={setField("request")}
                          placeholder={t.leadTaskPh}
                          maxLength={2000}
                          rows={4}
                        />
                      </label>
                    </>
                  )}

                  {errorBox}

                  <div className={styles.actions}>
                    <button
                      type="button"
                      className={styles.back}
                      onClick={skipQuiz}
                      disabled={status === "loading"}
                    >
                      {t.leadQuizSkip}
                    </button>
                    <button
                      type="submit"
                      className={styles.submit}
                      disabled={status === "loading"}
                    >
                      {status === "loading" ? (
                        t.leadSubmitting
                      ) : quizStep < QUIZ_STEPS - 1 ? (
                        <>
                          {t.leadNext} <span aria-hidden="true">→</span>
                        </>
                      ) : (
                        <>
                          {t.leadQuizSend} <span aria-hidden="true">→</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
