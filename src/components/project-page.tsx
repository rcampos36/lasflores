"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { BrandWordmark } from "@/components/brand-wordmark";
import { LocaleProvider, useLocale } from "@/components/locale-provider";
import { PageChrome } from "@/components/page-chrome";
import type { Project, SiteContent } from "@/lib/content";
import {
  formatProjectRichText,
  projectCta,
  projectGalleryAlt,
  projectImageAlt,
  projectOverviewParagraphs,
  projectOverviewTitle,
  projectPath,
  projectRoles,
  projectTags,
} from "@/lib/i18n";
import { armProjectBoot, clearProjectBootOverlay } from "@/lib/project-boot";

type BootPhase = "hold" | "exit" | "done";

/* Match home splash timing */
const BOOT_HOLD_MS = 2200;
const BOOT_EXIT_MS = 1400;
const SCROLL_NAV_THRESHOLD = 48;

type ProjectPageProps = {
  content: SiteContent;
  project: Project;
};

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="project-page__pager-icon">
      <path
        d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="project-page__pager-icon"
      style={{
        transform: direction === "prev" ? "scaleX(-1)" : undefined,
      }}
    >
      <path
        d="M9.5 5.5L16 12L9.5 18.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProjectPage({ content, project }: ProjectPageProps) {
  return (
    <LocaleProvider>
      <ProjectPageInner content={content} project={project} />
    </LocaleProvider>
  );
}

function ProjectPageInner({ content, project }: ProjectPageProps) {
  const { brand, menu, listing, projects } = content;
  const { locale, copy } = useLocale();
  const [bootPhase, setBootPhase] = useState<BootPhase>("hold");
  const [pagerVisible, setPagerVisible] = useState(false);
  const tags = projectTags(project, locale);
  const imageAlt = projectImageAlt(project, locale);
  const ctaLabel = projectCta(project, locale);
  const ctaHref = project.ctaHref?.trim() || "#";
  const listingLabel = locale === "en" ? listing.titleEn : listing.title;
  const roles = projectRoles(project, locale);
  const overviewTitle = projectOverviewTitle(project, locale);
  const overviewParagraphs = projectOverviewParagraphs(project, locale);
  const hasOverview = Boolean(overviewTitle || overviewParagraphs.length || roles.length);
  const gallery = project.gallery ?? [];

  const { prevProject, nextProject } = useMemo(() => {
    const index = projects.findIndex((item) => item.id === project.id);
    if (index < 0 || projects.length < 2) {
      return { prevProject: null, nextProject: null };
    }
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    return { prevProject: prev, nextProject: next };
  }, [projects, project.id]);

  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setBootPhase("done");
      clearProjectBootOverlay();
      delete document.documentElement.dataset.booting;
      delete document.documentElement.dataset.projectBoot;
      return;
    }

    document.documentElement.dataset.booting = "true";
    document.documentElement.dataset.projectBoot = "true";
    window.scrollTo(0, 0);

    /* Keep the click splash through the hold, then reveal the project sheet */
    const exitTimer = window.setTimeout(() => {
      clearProjectBootOverlay();
      setBootPhase("exit");
    }, BOOT_HOLD_MS);
    const doneTimer = window.setTimeout(() => {
      setBootPhase("done");
      clearProjectBootOverlay();
      delete document.documentElement.dataset.booting;
      delete document.documentElement.dataset.projectBoot;
    }, BOOT_HOLD_MS + BOOT_EXIT_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      clearProjectBootOverlay();
      delete document.documentElement.dataset.booting;
      delete document.documentElement.dataset.projectBoot;
    };
  }, []);

  useEffect(() => {
    if (bootPhase === "done") {
      clearProjectBootOverlay();
      delete document.documentElement.dataset.booting;
      delete document.documentElement.dataset.projectBoot;
    }
  }, [bootPhase]);

  useEffect(() => {
    const onScroll = () => {
      setPagerVisible(window.scrollY > SCROLL_NAV_THRESHOLD);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="project-page"
      data-boot={bootPhase}
      data-pager={pagerVisible ? "visible" : "hidden"}
      style={{ ["--project-bg" as string]: project.color }}
    >
      <div
        className="project-page__boot"
        aria-hidden={bootPhase === "done"}
      >
        <div className="@container boot-splash__brand">
          <BrandWordmark
            tone="white"
            name={brand.name}
            className="boot-splash__logo"
            priority
          />
          <p
            className="boot-splash__tagline creative-co flex justify-between font-thin text-[clamp(2rem,8.6cqw,3.85rem)] leading-none text-[#3858E9] uppercase"
            aria-label={brand.tagline}
          >
            {brand.tagline.split("").map((char, index) => (
              <span
                key={`project-splash-${char}-${index}`}
                aria-hidden={char === " "}
              >
                {char === " " ? "\u00a0" : char}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="project-page__sheet">
        <PageChrome
          brandName={brand.name}
          menu={menu}
          menuId="project-menu-panel"
          crumb={
            <>
              <Link href="/#proyectos">{listingLabel}</Link>
              <span className="project-page__crumb-dot" aria-hidden />
              <span>{project.title}</span>
            </>
          }
        />

        <main className="project-page__main">
          <div className="project-page__intro">
            <h1 className="project-page__title">{project.title}</h1>
            <a
              href={ctaHref}
              className="project-page__cta"
              {...(/^https?:\/\//.test(ctaHref)
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <span>{ctaLabel}</span>
              <span className="project-page__cta-dot" aria-hidden />
            </a>
          </div>

          <div className="project-page__rule" aria-hidden />

          <div className="project-page__meta">
            <p className="project-page__summary">{tags[1]}</p>
            <p className="project-page__category">{tags[0]}</p>
            <span className="project-page__year">{project.year}</span>
          </div>

          <div
            className="project-page__media"
            style={{ backgroundColor: project.media }}
          >
            {project.image ? (
              <Image
                src={project.image}
                alt={imageAlt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            ) : null}
          </div>

          {hasOverview ? (
            <section className="project-page__overview">
              {roles.length ? (
                <ul className="project-page__roles">
                  {roles.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>
              ) : (
                <div />
              )}
              <div className="project-page__overview-copy">
                {overviewTitle ? (
                  <h2
                    className="project-page__overview-title"
                    dangerouslySetInnerHTML={{
                      __html: formatProjectRichText(overviewTitle),
                    }}
                  />
                ) : null}
                {overviewParagraphs.map((paragraph, index) => (
                  <p
                    key={`overview-p-${index}`}
                    className="project-page__overview-p"
                    dangerouslySetInnerHTML={{
                      __html: formatProjectRichText(paragraph),
                    }}
                  />
                ))}
              </div>
            </section>
          ) : null}

          {gallery.map((item, index) => (
            <div
              key={`${item.image}-${index}`}
              className="project-page__media project-page__media--gallery"
              style={{ backgroundColor: project.media }}
            >
              <Image
                src={item.image}
                alt={projectGalleryAlt(item, locale)}
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          ))}
        </main>
      </div>

      <nav
        className="project-page__pager"
        aria-label={locale === "en" ? "Project navigation" : "Navegación del proyecto"}
        aria-hidden={!pagerVisible}
      >
        <div className="project-page__pager-bar">
          {prevProject ? (
            <Link
              href={projectPath(prevProject)}
              className="project-page__pager-btn"
              aria-label={`${copy.previousProject}: ${prevProject.title}`}
              tabIndex={pagerVisible ? 0 : -1}
              onClick={() => armProjectBoot(brand)}
            >
              <ChevronIcon direction="prev" />
            </Link>
          ) : (
            <span className="project-page__pager-btn is-disabled" aria-hidden />
          )}

          <Link
            href="/#proyectos"
            className="project-page__pager-btn project-page__pager-btn--close"
            aria-label={copy.closeProject}
            tabIndex={pagerVisible ? 0 : -1}
          >
            <CloseIcon />
          </Link>

          {nextProject ? (
            <Link
              href={projectPath(nextProject)}
              className="project-page__pager-btn"
              aria-label={`${copy.followingProject}: ${nextProject.title}`}
              tabIndex={pagerVisible ? 0 : -1}
              onClick={() => armProjectBoot(brand)}
            >
              <ChevronIcon direction="next" />
            </Link>
          ) : (
            <span className="project-page__pager-btn is-disabled" aria-hidden />
          )}
        </div>
      </nav>
    </div>
  );
}
