import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";
import { getSiteContent } from "@/lib/content";
import { contactCopy } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: `${contactCopy.es.metaTitle} · ${content.brand.title}`,
    description: content.brand.description,
  };
}

export default async function ContactRoute() {
  const content = await getSiteContent();
  return <ContactPage content={content} />;
}
