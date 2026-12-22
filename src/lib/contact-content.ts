import type { ContactContent } from "@/lib/content";

/** Used when content/site.json has no `contact` block yet */
export const defaultContact: ContactContent = {
  title: "Contacto",
  titleEn: "Contact",
  kicker: "Aquí es donde empieza todo",
  kickerEn: "This is where it all starts",
  lead: "Sigue el procedimiento con calma.",
  leadEn: "Follow the procedure calmly.",
  image: "/hero/atelier-large.jpg",
  imageAlt: "El estudio de Las Flores",
  imageAltEn: "The Las Flores studio",
  email: "info@lasflorescreativeco.com",
  rows: [
    {
      label: "Un proyecto",
      labelEn: "A project",
      hint: "/ cuéntanos tu proyecto",
      hintEn: "/ tell us about your project",
      subject: "Nuevo proyecto",
      subjectEn: "New project",
    },
    {
      label: "Candidatura",
      labelEn: "Join us",
      hint: "/ envíanos tu portafolio",
      hintEn: "/ send us your portfolio",
      subject: "Candidatura",
      subjectEn: "Application",
    },
    {
      label: "Saber más",
      labelEn: "Learn more",
      hint: "/ o simplemente salúdanos",
      hintEn: "/ or just say hello",
      subject: "Hola Las Flores",
      subjectEn: "Hello Las Flores",
    },
  ],
};
