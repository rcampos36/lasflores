import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "edit_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7;
export const MIN_PASSWORD_LENGTH = 12;

/**
 * - "open": local development without a password, no login needed
 * - "locked": deployed without a usable ADMIN_PASSWORD, nobody gets in
 * - "password": log in with ADMIN_PASSWORD
 */
export function getAuthMode(): "open" | "locked" | "password" {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (password.length >= MIN_PASSWORD_LENGTH) return "password";
  if (!password && process.env.NODE_ENV === "development") return "open";
  return "locked";
}

let cachedKey: { password: string; key: Buffer } | null = null;

/** Derived from the password, so changing it ends every session */
function signingKey() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (cachedKey?.password !== password) {
    cachedKey = { password, key: scryptSync(password, "las-flores-edit", 32) };
  }
  return cachedKey.key;
}

function sign(expires: string) {
  return createHmac("sha256", signingKey()).update(expires).digest("hex");
}

function safeEqual(a: string, b: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

export function isCorrectPassword(candidate: string) {
  return (
    getAuthMode() === "password" &&
    safeEqual(candidate, process.env.ADMIN_PASSWORD ?? "")
  );
}

export async function isEditor() {
  // Read the cookie first so callers always render at request time
  const value = (await cookies()).get(COOKIE_NAME)?.value ?? "";
  const mode = getAuthMode();
  if (mode !== "password") return mode === "open";

  const [expires = "", signature = ""] = value.split(".");
  return (
    /^\d+$/.test(expires) &&
    Number(expires) > Date.now() &&
    safeEqual(signature, sign(expires))
  );
}

export async function startSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE_NAME, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE_NAME);
}
