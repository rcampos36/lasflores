"use client";

import Image from "next/image";
import { useEffect } from "react";
import { ClosingFooter } from "@/components/closing-footer";
import { LocaleProvider, useLocale } from "@/components/locale-provider";
import { MenuArrow } from "@/components/site-menu";
import { PageChrome } from "@/components/page-chrome";
import type { SiteContent } from "@/lib/content";
import { contactCopy, type ContactRowKind } from "@/lib/i18n";
import {
  isSectionCoverActive,
  revealSectionCover,
} from "@/lib/section-transition";

type ContactPageProps = {
  content: SiteContent;
};

/** Beat under the cover so the page settles before it slides away */
const COVER_REVEAL_DELAY_MS = 250;

/** Inbox for every contact option on this page */
const CONTACT_EMAIL = "info@lasfloresco.ai";

export function ContactPage({ content }: ContactPageProps) {
  return (
    <LocaleProvider>
      <ContactPageInner content={content} />
    </LocaleProvider>
  );
}

function mailto(email: string, subject: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

function ContactPageInner({ content }: ContactPageProps) {
  const { brand, menu, socials, closing } = content;
  const { locale } = useLocale();
  const copy = contactCopy[locale];

  /* Arrived behind the black splash cover: slide it away over this page */
  useEffect(() => {
    if (!isSectionCoverActive()) return;
    window.scrollTo(0, 0);
    const timer = window.setTimeout(() => {
      void revealSectionCover();
    }, COVER_REVEAL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const rows: { kind: ContactRowKind; email: string }[] = [
    { kind: "project", email: CONTACT_EMAIL },
    { kind: "jobs", email: CONTACT_EMAIL },
    { kind: "hello", email: CONTACT_EMAIL },
  ];

  return (
    <div className="contact-page">
      <PageChrome
        brandName={brand.name}
        menu={menu}
        menuId="contact-menu-panel"
      />

      <main className="contact-page__main">
        <section className="contact-page__hero">
          <div className="contact-page__hero-copy">
            <h1 className="contact-page__title">
              <span className="contact-page__rise">{copy.title}</span>
            </h1>
            <p className="contact-page__kicker">{copy.kicker}</p>
          </div>
          <div className="contact-page__media">
            <Image
              src="/hero/atelier-large.jpg"
              alt={copy.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </section>

        <div className="project-page__rule" aria-hidden />

        <div className="contact-page__lead-row">
          <a
            href="#contact-options"
            className="contact-page__down"
            aria-label={copy.scrollHint}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path
                d="M12 4v15.5M5.5 13 12 19.5 18.5 13"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <p className="contact-page__lead">{copy.lead}</p>
        </div>

        <ol id="contact-options" className="contact-page__list">
          {rows.map((row, index) => {
            const rowCopy = copy.rows[row.kind];
            return (
              <li key={row.kind}>
                <a
                  href={mailto(row.email, rowCopy.subject)}
                  className="contact-page__row"
                >
                  <span className="contact-page__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="contact-page__body">
                    <span className="contact-page__label">{rowCopy.label}</span>
                    <span className="contact-page__hint">
                      <span className="contact-page__dot" aria-hidden>
                        <MenuArrow />
                      </span>
                      {rowCopy.hint}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </main>

      {closing ? (
        <section className="contact-page__closing closing-section">
          <ClosingFooter
            brandName={brand.name}
            closing={closing}
            socials={socials}
          />
        </section>
      ) : null}
    </div>
  );
}
