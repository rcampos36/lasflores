import { del, get, list, put } from "@vercel/blob";

/**
 * Live edits go to Vercel Blob, since the deployed site can't write its own
 * files. Every save is a new file: blob URLs are cached for a while, so
 * overwriting one would keep serving the old text. Older saves double as
 * backups.
 */
const PREFIX = "content/site-";
const KEEP_VERSIONS = 30;

/** Local development always edits the files in the project */
export function usesOnlineStorage() {
  return (
    process.env.NODE_ENV === "production" &&
    Boolean(process.env.BLOB_READ_WRITE_TOKEN)
  );
}

async function listVersions() {
  const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
  return blobs.sort((a, b) => b.pathname.localeCompare(a.pathname));
}

/** Newest saved content, or null before the first save */
export async function readOnlineContent(): Promise<string | null> {
  const [latest] = await listVersions();
  if (!latest) return null;
  const result = await get(latest.url, { access: "public" });
  if (!result || result.statusCode !== 200) {
    throw new Error(`Could not read ${latest.pathname} from Vercel Blob.`);
  }
  return new Response(result.stream).text();
}

export async function writeOnlineContent(json: string) {
  // ISO dates sort by name in the order they were saved
  await put(`${PREFIX}${new Date().toISOString()}.json`, json, {
    access: "public",
    addRandomSuffix: true,
    contentType: "application/json",
  });

  try {
    const old = (await listVersions()).slice(KEEP_VERSIONS);
    if (old.length > 0) await del(old.map((blob) => blob.url));
  } catch (error) {
    // The save itself worked; the next one tidies up
    console.error("Could not remove old content versions", error);
  }
}
