import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import {
  getSiteContent,
  isValidSiteContent,
  saveSiteContent,
} from "@/lib/content";
import { isEditor } from "@/lib/edit-auth";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  if (!(await isEditor())) {
    return NextResponse.json(
      { error: "Your login has expired. Log in again in a new tab, then save here." },
      { status: 401 },
    );
  }

  const body = await request.json().catch(() => null);
  if (!isValidSiteContent(body)) {
    return NextResponse.json({ error: "Invalid content payload." }, { status: 400 });
  }

  try {
    await saveSiteContent(body);
  } catch (error) {
    console.error("Could not save the site content", error);
    return NextResponse.json(
      {
        error:
          process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN
            ? "Online storage isn't connected, so nothing was saved. Connect Vercel Blob to this project and redeploy."
            : "The storage didn't accept the save. Nothing was changed; try again.",
      },
      { status: 503 },
    );
  }

  // Expire immediately so editors see Spanish/updated copy on the next request.
  revalidateTag("site-content", { expire: 0 });
  revalidatePath("/", "layout");
  revalidatePath("/edit");
  revalidatePath("/proyectos", "layout");
  return NextResponse.json({ ok: true });
}
