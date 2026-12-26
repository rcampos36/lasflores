import type { Metadata } from "next";
import { Anton, Geist } from "next/font/google";
import Script from "next/script";
import { getSiteContent } from "@/lib/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const content = await getSiteContent();
  return {
    title: content.brand.title,
    description: content.brand.description,
  };
}

const bootSplashScript = `
(function () {
  try {
    var path = window.location.pathname || "";
    var isHome = path === "/" || path === "";
    var isProject = path.indexOf("/proyectos/") === 0;
    if (!isHome && !isProject) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.dataset.booting = "true";
    if (isProject) document.documentElement.dataset.projectBoot = "true";
  } catch (e) {}
})();
`;

const googleTagScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${anton.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f0efeb] font-sans text-[#0a0a0c]">
        <Script id="boot-splash" strategy="beforeInteractive">
          {bootSplashScript}
        </Script>
        {children}
        {/* Production only, so local work isn't counted as visits */}
        {process.env.NODE_ENV === "production" && (
          <>
            <Script id="google-tag-init">{googleTagScript}</Script>
            <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-MBHFFKQN" />
          </>
        )}
      </body>
    </html>
  );
}
