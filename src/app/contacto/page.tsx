import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";
import { defaultContact } from "@/lib/contact-content";
import { getSiteContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: `${(content.contact ?? defaultContact).title} · ${content.brand.title}`,
    description: content.brand.description,
  };
}

export default async function ContactRoute() {
  const content = await getSiteContent();
  return <ContactPage content={content} />;
}
