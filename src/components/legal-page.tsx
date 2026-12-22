"use client";

import { Fragment } from "react";
import { ClosingFooter } from "@/components/closing-footer";
import { EmailLink } from "@/components/email-link";
import { LocaleProvider, useLocale } from "@/components/locale-provider";
import { PageChrome } from "@/components/page-chrome";
import { defaultContact } from "@/lib/contact-content";
import type { SiteContent } from "@/lib/content";
import { legalCopy } from "@/lib/legal-content";

type LegalPageProps = {
  content: SiteContent;
};

export function LegalPage({ content }: LegalPageProps) {
  return (
    <LocaleProvider>
      <LegalPageInner content={content} />
    </LocaleProvider>
  );
}

function LegalPageInner({ content }: LegalPageProps) {
  const { brand, menu, socials, closing } = content;
  const { locale } = useLocale();
  const legal = legalCopy[locale];
  const email =
    closing?.emails[0] || (content.contact ?? defaultContact).email;

  return (
    <div className="contact-page">
      <PageChrome brandName={brand.name} menu={menu} menuId="legal-menu-panel" />

      <main className="contact-page__main">
        <h1 className="contact-page__title legal-page__title">
          <span className="contact-page__rise">{legal.title}</span>
        </h1>
        <p className="contact-page__kicker legal-page__updated">
          {legal.updated}
        </p>

        {legal.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="legal-page__section"
            aria-labelledby={`${section.id}-title`}
          >
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            <div className="legal-page__blocks">
              {section.blocks.map((block) => (
                <div key={block.heading}>
                  <h3>{block.heading}</h3>
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph}>
                      {paragraph.split("{email}").map((part, index) => (
                        <Fragment key={index}>
                          {index > 0 ? (
                            <EmailLink email={email}>{email}</EmailLink>
                          ) : null}
                          {part}
                        </Fragment>
                      ))}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        ))}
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
