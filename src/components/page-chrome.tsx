"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { LanguageToggle } from "@/components/language-toggle";
import { useLocale } from "@/components/locale-provider";
import { MenuArrow, SiteMenu } from "@/components/site-menu";
import type { MenuItem } from "@/lib/content";
import { menuLabel } from "@/lib/i18n";

type PageChromeProps = {
  brandName: string;
  menu: MenuItem[];
  /** Middle slot, e.g. a breadcrumb */
  crumb?: ReactNode;
  menuId: string;
};

/** Absolute hrefs so home anchors work from inner pages */
function absoluteHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

/** Shared header for inner pages: brand, crumb, language toggle and menu pill */
export function PageChrome({ brandName, menu, crumb, menuId }: PageChromeProps) {
  const { locale, copy } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="project-page__chrome">
        <Link href="/#top" className="project-page__brand">
          {brandName}
        </Link>

        {crumb ? <p className="project-page__crumb">{crumb}</p> : null}

        <div className="project-page__actions">
          <LanguageToggle className="project-page__lang hidden sm:inline-flex" />
          <div className="relative">
            <button
              type="button"
              className="menu-pill"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="menu-pill__label">{copy.menu}</span>
              <span className="menu-pill__cluster" aria-hidden>
                <span className="menu-pill__grow" />
                <span className="menu-pill__orb-slot">
                  <span className="menu-pill__orb">
                    <span className="menu-pill__burger">
                      <span />
                      <span />
                    </span>
                  </span>
                </span>
              </span>
            </button>
            {menuOpen ? (
              <nav
                id={menuId}
                aria-label={copy.menuAria}
                className="absolute top-[calc(100%+0.75rem)] right-0 z-20 w-56 rounded-2xl bg-[#f0efeb] p-3 text-[#0a0a0c] shadow-[0_16px_40px_rgba(0,0,0,0.16)]"
              >
                <ul className="flex flex-col">
                  <li>
                    <Link
                      href="/"
                      className="site-menu-link flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] hover:bg-black/5"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="site-menu-dot-slot" aria-hidden>
                        <span className="site-menu-dot bg-[#3858E9]">
                          <MenuArrow />
                        </span>
                      </span>
                      Home
                    </Link>
                  </li>
                  {menu.map((item) => (
                    <li key={item.href}>
                      <a
                        href={absoluteHref(item.href)}
                        className="site-menu-link flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] hover:bg-black/5"
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="site-menu-dot-slot" aria-hidden>
                          <span
                            className="site-menu-dot"
                            style={{ backgroundColor: item.color }}
                          >
                            <MenuArrow />
                          </span>
                        </span>
                        {menuLabel(item, locale)}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        </div>
      </header>

      <div className="project-page__mobile-menu lg:hidden">
        <SiteMenu
          items={menu.map((item) => ({ ...item, href: absoluteHref(item.href) }))}
        />
      </div>
    </>
  );
}
