"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useId, useState } from "react";
import { useLocale } from "../../lib/locale-context";
import { JsonLd } from "../components/seo/JsonLd";
import { kit, DisplayTitle, PageHead } from "../components/kit/Kit";
import styles from "./support.module.css";

/* ---------- FAQ Accordion Item ---------- */
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const answerId = useId();
  return (
    <div className={styles.faqItem}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={answerId}
        className={styles.faqButton}
      >
        {question}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" data-open={open || undefined}>
          <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={answerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className={styles.faqAnswer}
          >
            <div>{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Support() {
  const { locale, t } = useLocale();

  const faqs = [
    { q: t("supportPage.faq1Q"), a: t("supportPage.faq1A") },
    { q: t("supportPage.faq2Q"), a: t("supportPage.faq2A") },
    { q: t("supportPage.faq3Q"), a: t("supportPage.faq3A") },
    { q: t("supportPage.faq4Q"), a: t("supportPage.faq4A") },
    { q: t("supportPage.faq5Q"), a: t("supportPage.faq5A") },
    { q: t("supportPage.faq6Q"), a: t("supportPage.faq6A") },
    { q: t("supportPage.faq7Q"), a: t("supportPage.faq7A") },
    { q: t("supportPage.faq8Q"), a: t("supportPage.faq8A") },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <main className={styles.page} lang={locale}>
      <JsonLd data={faqJsonLd} />
      <Link href={`/${locale}`} className={styles.back}>{t("common.backToHome")}</Link>

      <div className={styles.headWrap}>
        <PageHead kicker={t("supportPage.label")} title={t("supportPage.title")} sub={t("supportPage.subtitle")} />
      </div>

      {/* Contact cards */}
      <section className={styles.contacts}>
        <div className={styles.contact} data-tone="dark">
          <span className={styles.contactIcon} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </span>
          <h3>{t("supportPage.emailTitle")}</h3>
          <p>{t("supportPage.emailDesc")}</p>
          <a href="mailto:support@sweezy.world" className={styles.mail}>
            support@sweezy.world
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className={styles.contact}>
          <span className={styles.contactIcon} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </span>
          <h3>{t("supportPage.responseTitle")}</h3>
          <p>{t("supportPage.responseDesc")}</p>
          <span className={styles.hours}>{t("supportPage.responseHours")}</span>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section}>
        <div className={kit.faq}>
          <div className={styles.faqHead}>
            <DisplayTitle title={t("supportPage.faqTitle")} />
          </div>
          <div className={styles.faqList}>
            {faqs.map((faq, i) => (
              <FaqItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Still need help? */}
      <section className={styles.section}>
        <div className={styles.help}>
          <div>
            <h3>{t("supportPage.stillNeedHelp")}</h3>
            <p>{t("supportPage.stillNeedHelpDesc")}</p>
          </div>
          <a href="mailto:support@sweezy.world" className={kit.btnDark}>
            {t("supportPage.contactSupport")}
          </a>
        </div>
      </section>
    </main>
  );
}
