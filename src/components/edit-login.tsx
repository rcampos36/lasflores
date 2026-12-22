"use client";

import { useActionState } from "react";
import { login } from "@/app/edit/actions";

export function EditLogin() {
  const [state, action, pending] = useActionState(login, null);

  return (
    <form
      action={action}
      className="flex max-w-sm flex-col gap-4 rounded-3xl border border-black/5 bg-white/70 p-6"
    >
      <label className="flex flex-col gap-2 text-sm">
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          aria-describedby={state ? "login-error" : undefined}
          className="rounded-xl border border-black/10 bg-white px-3 py-2.5"
        />
      </label>
      {state ? (
        <p id="login-error" role="alert" className="text-sm text-[#a3231f]">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded-full bg-[#161616] px-5 py-2.5 text-sm text-white transition-opacity disabled:opacity-50"
      >
        {pending ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}
