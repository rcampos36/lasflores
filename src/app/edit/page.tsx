import type { Metadata } from "next";
import { Suspense } from "react";
import { logout } from "@/app/edit/actions";
import { ContentEditor } from "@/components/content-editor";
import { EditLogin } from "@/components/edit-login";
import { readSiteContent } from "@/lib/content";
import { getAuthMode, isEditor, MIN_PASSWORD_LENGTH } from "@/lib/edit-auth";
import { usesOnlineStorage } from "@/lib/online-storage";

export const metadata: Metadata = {
  title: "Edit site",
  robots: { index: false, follow: false },
};

const pillClass =
  "rounded-full border border-black/15 px-4 py-2 text-sm transition-colors hover:bg-black hover:text-white";

async function Editor() {
  if (!(await isEditor())) {
    return getAuthMode() === "password" ? (
      <EditLogin />
    ) : (
      <p className="max-w-xl text-sm leading-6">
        Editing is locked because no password is set. Add an{" "}
        <code>ADMIN_PASSWORD</code> of at least {MIN_PASSWORD_LENGTH} characters
        to the site&apos;s environment variables and redeploy.
      </p>
    );
  }

  const content = await readSiteContent();

  return (
    <>
      {getAuthMode() === "password" ? (
        <form action={logout} className="self-end">
          <button type="submit" className={pillClass}>
            Log out
          </button>
        </form>
      ) : null}
      <ContentEditor
        initialContent={content}
        onlineStorage={usesOnlineStorage()}
      />
    </>
  );
}

export default function EditPage() {
  return (
    <main className="min-h-dvh bg-[#f0efeb] px-5 py-10 text-[#0a0a0c] sm:px-8">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-black/10 pb-6">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase opacity-55">
              Content
            </p>
            <h1 className="mt-2 text-3xl tracking-[-0.04em]">Edit site</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 opacity-70">
              Edit brand, menu, socials, projects, expertises, the closing
              section, and the contact page.
            </p>
          </div>
          <a href="/" className={pillClass}>
            View site
          </a>
        </header>

        <Suspense fallback={<p className="text-sm opacity-70">Loading...</p>}>
          <Editor />
        </Suspense>
      </div>
    </main>
  );
}
