"use client";

import { useEffect, useRef, useState } from "react";
import { BrandWordmark } from "@/components/brand-wordmark";
import { EmailLink } from "@/components/email-link";
import { useLocale } from "@/components/locale-provider";
import type { ClosingContent, SocialLink } from "@/lib/content";
import { closingLegal } from "@/lib/i18n";
import { LEGAL_PATH } from "@/lib/legal-content";
import { outsideLinkProps } from "@/lib/outside-link";

type ClosingFooterProps = {
  brandName: string;
  closing: ClosingContent;
  socials: SocialLink[];
};

/** Address / contact / socials / legal columns plus the full-bleed wordmark */
export function ClosingFooter({ brandName, closing, socials }: ClosingFooterProps) {
  const { locale } = useLocale();
  const markRef = useRef<HTMLDivElement>(null);
  const [markInView, setMarkInView] = useState(false);

  useEffect(() => {
    const mark = markRef.current;
    if (!mark) return;
    const observer = new IntersectionObserver(
      ([entry]) => setMarkInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.35 },
    );
    observer.observe(mark);
    return () => observer.disconnect();
  }, []);

  // "#" is the old placeholder, still in content saved from /edit
  const legalHref =
    closing.legalHref && closing.legalHref !== "#"
      ? closing.legalHref
      : LEGAL_PATH;

  return (
    <>
      <footer className="closing-section__footer">
        <div className="closing-section__col">
          {closing.address.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="closing-section__col">
          {closing.emails.map((email) => (
            <EmailLink key={email} email={email}>
              {email}
            </EmailLink>
          ))}
          {closing.phone ? (
            <a href={`tel:${closing.phone.replace(/\s+/g, "")}`}>
              {closing.phone}
            </a>
          ) : null}
        </div>
        <div className="closing-section__col">
          {socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              {...outsideLinkProps(item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="closing-section__col closing-section__col--end">
          <a href={legalHref} {...outsideLinkProps(legalHref)}>
            {closingLegal(closing, locale)}
          </a>
          <p>{closing.copyright}</p>
        </div>
      </footer>

      <div
        ref={markRef}
        className="closing-section__mark"
        data-inview={markInView ? "true" : "false"}
      >
        <div className="closing-section__mark-clip">
          <BrandWordmark
            tone="white"
            name={brandName}
            className="closing-section__mark-img"
          />
        </div>
      </div>
    </>
  );
}
