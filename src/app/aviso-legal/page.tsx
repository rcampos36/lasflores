import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: `Aviso legal y privacidad · ${content.brand.title}`,
    description: "Privacidad y condiciones de uso de este sitio.",
  };
}

export default async function LegalRoute() {
  const content = await getSiteContent();
  return <LegalPage content={content} />;
}
