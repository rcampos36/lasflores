export type Locale = "es" | "en";

export const DEFAULT_LOCALE: Locale = "es";
export const LOCALE_STORAGE_KEY = "las-flores-locale";

export const uiCopy = {
  es: {
    menu: "Menú",
    menuAria: "Principal",
    toggleLabel: "Cambiar idioma",
    viewProjects: "Ver los proyectos",
    nextProject: (title: string) =>
      `Ver el siguiente proyecto después de ${title}`,
    closeProject: "Cerrar proyecto",
    previousProject: "Proyecto anterior",
    followingProject: "Proyecto siguiente",
  },
  en: {
    menu: "Menu",
    menuAria: "Main",
    toggleLabel: "Switch language",
    viewProjects: "View the projects",
    nextProject: (title: string) => `View next project after ${title}`,
    closeProject: "Close project",
    previousProject: "Previous project",
    followingProject: "Next project",
  },
} as const;

export function menuLabel(
  item: { label: string; labelEn: string },
  locale: Locale,
) {
  return locale === "en" ? item.labelEn : item.label;
}

export function projectTags(
  project: { tags: [string, string]; tagsEn: [string, string] },
  locale: Locale,
): [string, string] {
  return locale === "en" ? project.tagsEn : project.tags;
}

export function projectImageAlt(
  project: { imageAlt: string; imageAltEn: string },
  locale: Locale,
) {
  return locale === "en" ? project.imageAltEn : project.imageAlt;
}

export function projectCta(
  project: { cta?: string; ctaEn?: string },
  locale: Locale,
) {
  if (locale === "en") return project.ctaEn || "View the project";
  return project.cta || "Ver el proyecto";
}

export function projectRoles(
  project: { roles?: string[]; rolesEn?: string[] },
  locale: Locale,
) {
  if (locale === "en") return project.rolesEn ?? project.roles ?? [];
  return project.roles ?? [];
}

export function projectOverviewTitle(
  project: { overviewTitle?: string; overviewTitleEn?: string },
  locale: Locale,
) {
  if (locale === "en") {
    return project.overviewTitleEn || project.overviewTitle || "";
  }
  return project.overviewTitle || "";
}

export function projectOverviewParagraphs(
  project: { overviewParagraphs?: string[]; overviewParagraphsEn?: string[] },
  locale: Locale,
) {
  if (locale === "en") {
    return project.overviewParagraphsEn ?? project.overviewParagraphs ?? [];
  }
  return project.overviewParagraphs ?? [];
}

export function projectGalleryAlt(
  item: { imageAlt: string; imageAltEn: string },
  locale: Locale,
) {
  return locale === "en" ? item.imageAltEn || item.imageAlt : item.imageAlt;
}

/** Minimal inline markup: **bold** and pass-through of <u>…</u> */
export function formatProjectRichText(value: string) {
  const escaped = value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .replace(/&lt;u&gt;/gi, "<u>")
    .replace(/&lt;\/u&gt;/gi, "</u>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

export function projectPath(project: { title: string; slug?: string }) {
  const slug =
    project.slug?.trim() ||
    project.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  return `/proyectos/${slug}`;
}

export function listingTitle(
  listing: { title: string; titleEn: string },
  locale: Locale,
) {
  return locale === "en" ? listing.titleEn : listing.title;
}

export function listingBlurb(
  listing: { blurb: string; blurbEn: string },
  locale: Locale,
) {
  return locale === "en" ? listing.blurbEn : listing.blurb;
}

export function listingItemLabel(
  item: { label: string; labelEn: string },
  locale: Locale,
) {
  return locale === "en" ? item.labelEn : item.label;
}

export function expertisesTitle(
  expertises: { title: string; titleEn: string },
  locale: Locale,
) {
  return locale === "en" ? expertises.titleEn : expertises.title;
}

export function expertisesCta(
  expertises: { cta: string; ctaEn: string },
  locale: Locale,
) {
  return locale === "en" ? expertises.ctaEn : expertises.cta;
}

export function expertiseItemTitle(
  item: { title: string; titleEn: string },
  locale: Locale,
) {
  return locale === "en" ? item.titleEn : item.title;
}

export function expertiseItemServices(
  item: { services: string[]; servicesEn: string[] },
  locale: Locale,
) {
  return locale === "en" ? item.servicesEn : item.services;
}

export function expertiseImageAlt(
  item: { imageAlt: string; imageAltEn: string },
  locale: Locale,
) {
  return locale === "en" ? item.imageAltEn : item.imageAlt;
}

export function closingHeadline(
  closing: { headline: string; headlineEn: string },
  locale: Locale,
) {
  return locale === "en" ? closing.headlineEn : closing.headline;
}

export function closingCta(
  closing: { cta: string; ctaEn: string },
  locale: Locale,
) {
  return locale === "en" ? closing.ctaEn : closing.cta;
}

export function closingLegal(
  closing: { legal: string; legalEn: string },
  locale: Locale,
) {
  return locale === "en" ? closing.legalEn : closing.legal;
}

export type ContactRowKind = "project" | "jobs" | "hello";

export const contactCopy = {
  es: {
    metaTitle: "Contacto",
    title: "Contacto",
    kicker: "Aquí es donde empieza todo",
    lead: "Sigue el procedimiento con calma.",
    imageAlt: "El estudio de Las Flores",
    scrollHint: "Ver las opciones de contacto",
    rows: {
      project: {
        label: "Un proyecto",
        hint: "/ cuéntanos tu proyecto",
        subject: "Nuevo proyecto",
      },
      jobs: {
        label: "Candidatura",
        hint: "/ envíanos tu portafolio",
        subject: "Candidatura",
      },
      hello: {
        label: "Saber más",
        hint: "/ o simplemente salúdanos",
        subject: "Hola Las Flores",
      },
    },
  },
  en: {
    metaTitle: "Contact",
    title: "Contact",
    kicker: "This is where it all starts",
    lead: "Follow the procedure calmly.",
    imageAlt: "The Las Flores studio",
    scrollHint: "See the contact options",
    rows: {
      project: {
        label: "A project",
        hint: "/ tell us about your project",
        subject: "New project",
      },
      jobs: {
        label: "Join us",
        hint: "/ send us your portfolio",
        subject: "Application",
      },
      hello: {
        label: "Learn more",
        hint: "/ or just say hello",
        subject: "Hello Las Flores",
      },
    },
  },
} as const;
