const OWN_HOSTS = new Set([
  "lasflorescreativeco.com",
  "www.lasflorescreativeco.com",
  "lasflores.vercel.app",
]);

/** Spread on an <a>: links that leave the site open in a new tab */
export function outsideLinkProps(href: string) {
  if (!/^(https?:)?\/\//i.test(href)) return {};
  try {
    if (OWN_HOSTS.has(new URL(href, "https://lasflorescreativeco.com").hostname)) {
      return {};
    }
  } catch {
    return {};
  }
  return { target: "_blank", rel: "noopener noreferrer" };
}
