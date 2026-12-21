import { splashBrandMarkup } from "@/lib/project-boot";

/**
 * Black splash (white wordmark) that hides an in-page jump: it slides in,
 * the page jumps underneath, then it slides away revealing the new section.
 */

type Brand = { name: string; tagline: string };

const COVER_ID = "section-cover";
/* Keep in sync with .section-cover transitions in globals.css */
const ENTER_MS = 750;
const HOLD_MS = 550;
const EXIT_MS = 1100;

const wait = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));
const nextFrame = () =>
  new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));

function createCover(brand: Brand, state: "before" | "shown") {
  document.getElementById(COVER_ID)?.remove();
  const cover = document.createElement("div");
  cover.id = COVER_ID;
  cover.className = "section-cover";
  cover.dataset.state = state;
  cover.setAttribute("aria-hidden", "true");
  cover.innerHTML = splashBrandMarkup(brand);
  document.body.appendChild(cover);
  return cover;
}

export function isSectionCoverActive() {
  return Boolean(document.getElementById(COVER_ID));
}

/** Cover already in place on first paint (arriving from another page) */
export function showSectionCover(brand: Brand) {
  createCover(brand, "shown");
}

/** Slide the cover away and remove it */
export async function revealSectionCover() {
  const cover = document.getElementById(COVER_ID);
  if (!cover) return;
  /* Let the scroll-driven stage paint its new position first */
  await nextFrame();
  await nextFrame();
  await wait(120);
  cover.dataset.state = "leaving";
  await wait(EXIT_MS);
  cover.remove();
}

/** Slide in, run the jump while covered, slide out */
export async function coverSectionJump(brand: Brand, jump: () => void) {
  if (isSectionCoverActive()) return;
  const cover = createCover(brand, "before");
  void cover.offsetWidth;
  cover.dataset.state = "shown";
  await wait(ENTER_MS + HOLD_MS);
  jump();
  await revealSectionCover();
}

/**
 * Slide the cover in, then navigate to another page. The cover lives on
 * <body>, so it survives the client-side route change; the destination page
 * calls revealSectionCover() once it has rendered.
 */
export async function coverThenNavigate(brand: Brand, navigate: () => void) {
  if (isSectionCoverActive()) return;
  const cover = createCover(brand, "before");
  void cover.offsetWidth;
  cover.dataset.state = "shown";
  await wait(ENTER_MS + HOLD_MS);
  navigate();
}
