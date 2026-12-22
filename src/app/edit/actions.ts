"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { endSession, isCorrectPassword, startSession } from "@/lib/edit-auth";

const MAX_FAILURES = 8;
const WINDOW_MS = 15 * 60 * 1000;

/** Per server instance: slows guessing down, on top of the long password */
const failures = new Map<string, { count: number; until: number }>();

export type LoginState = { error: string } | null;

export async function login(
  _previous: LoginState,
  form: FormData,
): Promise<LoginState> {
  const forwarded = (await headers()).get("x-forwarded-for") ?? "";
  const visitor = forwarded.split(",")[0].trim() || "unknown";
  const now = Date.now();
  for (const [key, entry] of failures) {
    if (entry.until < now) failures.delete(key);
  }

  const failed = failures.get(visitor);
  if (failed && failed.count >= MAX_FAILURES) {
    return { error: "Too many attempts. Wait 15 minutes and try again." };
  }

  if (!isCorrectPassword(String(form.get("password") ?? ""))) {
    failures.set(visitor, {
      count: (failed?.count ?? 0) + 1,
      until: now + WINDOW_MS,
    });
    return { error: "That password isn't right. Try again." };
  }

  failures.delete(visitor);
  await startSession();
  redirect("/edit");
}

export async function logout() {
  await endSession();
  redirect("/edit");
}
