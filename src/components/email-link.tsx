"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useLocale } from "@/components/locale-provider";
import { emailChooserCopy } from "@/lib/i18n";

type EmailLinkProps = {
  email: string;
  subject?: string;
  className?: string;
  children: ReactNode;
};

/**
 * A mailto: link does nothing on computers without a mail app set up, so
 * there it offers webmail and the address too. Phones go straight to mailto:.
 */
export function EmailLink({
  email,
  subject = "",
  className,
  children,
}: EmailLinkProps) {
  const [open, setOpen] = useState(false);
  const href = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

  return (
    <>
      <a
        href={href}
        className={className}
        onClick={(event) => {
          if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            return;
          }
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {open
        ? createPortal(
            <EmailChooser
              email={email}
              subject={subject}
              mailto={href}
              onClose={() => setOpen(false)}
            />,
            document.body,
          )
        : null}
    </>
  );
}

function EmailChooser({
  email,
  subject,
  mailto,
  onClose,
}: {
  email: string;
  subject: string;
  mailto: string;
  onClose: () => void;
}) {
  const { locale } = useLocale();
  const copy = emailChooserCopy[locale];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);
  const to = encodeURIComponent(email);
  const about = encodeURIComponent(subject);

  useEffect(() => {
    // No close() on cleanup: its event would report a close nobody asked for
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // close() gives focus back to the link; onClose() then removes the dialog
  const close = () => {
    dialogRef.current?.close();
    onClose();
  };
  const webmail = [
    {
      label: "Gmail",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${about}`,
    },
    {
      label: "Outlook",
      href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${about}`,
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="email-chooser"
      aria-labelledby="email-chooser-title"
      onClose={onClose}
      onClick={(event) => {
        // The panel fills the dialog, so this is a click on the backdrop
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="email-chooser__panel">
        <div className="email-chooser__head">
          <h2 id="email-chooser-title">{copy.title}</h2>
          <button type="button" onClick={close} aria-label={copy.close}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path
                d="M6 6l12 12M18 6 6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <p className="email-chooser__address">{email}</p>
        <ul>
          {webmail.map((option) => (
            <li key={option.label}>
              <a
                href={option.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
              >
                {option.label}
              </a>
            </li>
          ))}
          <li>
            <a href={mailto} onClick={close}>
              {copy.app}
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard
                  .writeText(email)
                  .then(() => setCopied("yes"))
                  .catch(() => setCopied("failed"));
              }}
            >
              <span aria-live="polite">
                {copied === "yes"
                  ? copy.copied
                  : copied === "failed"
                    ? copy.copyFailed
                    : copy.copy}
              </span>
            </button>
          </li>
        </ul>
      </div>
    </dialog>
  );
}
