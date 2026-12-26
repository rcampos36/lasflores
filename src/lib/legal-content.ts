import type { Locale } from "@/lib/i18n";

export const LEGAL_PATH = "/aviso-legal";

export type LegalSection = {
  id: string;
  title: string;
  /** `{email}` becomes a link to the site's email address */
  blocks: { heading: string; paragraphs: string[] }[];
};

type LegalCopy = {
  title: string;
  updated: string;
  sections: LegalSection[];
};

/**
 * Describes what the site really does. Update it, and `updated`, when adding
 * analytics, a contact form, embeds or anything else that handles visitor data.
 */
export const legalCopy: Record<Locale, LegalCopy> = {
  es: {
    title: "Aviso legal",
    updated: "Última actualización: 25 de diciembre de 2026",
    sections: [
      {
        id: "privacidad",
        title: "Privacidad",
        blocks: [
          {
            heading: "Quién es responsable",
            paragraphs: [
              "Las Flores Creative Co es responsable de los datos personales que se tratan a través de este sitio. Para cualquier duda sobre privacidad, escríbenos a {email}.",
            ],
          },
          {
            heading: "Qué datos recibimos",
            paragraphs: [
              "Este sitio no tiene formularios ni cuentas para visitantes. Solo recibimos los datos que tú decides enviarnos cuando nos escribes o nos llamas: tu nombre, tu correo o teléfono y lo que nos cuentes.",
              "Nuestro proveedor de alojamiento registra datos técnicos de cada visita, como la dirección IP, el navegador y la página solicitada, para que el sitio funcione y sea seguro.",
              "Google Analytics nos muestra cómo se usa el sitio: las páginas vistas, los clics en enlaces externos, el tipo de dispositivo y la ubicación aproximada.",
            ],
          },
          {
            heading: "Para qué los usamos",
            paragraphs: [
              "Usamos tus datos para responderte, preparar propuestas, gestionar un proyecto o valorar una candidatura, y las estadísticas de visitas para mejorar el sitio. No los vendemos ni los usamos para publicidad.",
              "Lo hacemos porque nos lo pides al contactarnos y por nuestro interés legítimo en atender los mensajes y mantener el sitio seguro.",
            ],
          },
          {
            heading: "Con quién los compartimos",
            paragraphs: [
              "Los tratan los proveedores que necesitamos para trabajar: Vercel, que aloja el sitio; Hostinger, que gestiona nuestro correo; y Google, que mide las visitas. Pueden procesar datos en otros países. También podríamos compartirlos si la ley nos obliga.",
            ],
          },
          {
            heading: "Cuánto tiempo los guardamos",
            paragraphs: [
              "Guardamos tus mensajes el tiempo necesario para atenderte y cumplir nuestras obligaciones legales. Después los eliminamos. Puedes pedirnos que los borremos antes.",
            ],
          },
          {
            heading: "Cookies y almacenamiento",
            paragraphs: [
              "Usamos cookies de Google Analytics para medir las visitas. Puedes bloquearlas o borrarlas desde los ajustes del navegador. No usamos cookies de publicidad.",
              "El sitio también guarda en tu navegador el idioma que eliges, solo para recordarlo en tu próxima visita. Puedes borrarlo desde los ajustes del navegador.",
              "Existe una cookie de sesión que solo se usa cuando nuestro equipo entra a editar el sitio.",
            ],
          },
          {
            heading: "Tus derechos",
            paragraphs: [
              "Según la ley que se te aplique, puedes pedirnos acceder a tus datos, corregirlos, borrarlos, recibir una copia u oponerte a su uso. Escríbenos a {email}. También puedes presentar una reclamación ante la autoridad de protección de datos de tu país.",
            ],
          },
        ],
      },
      {
        id: "legal",
        title: "Condiciones de uso",
        blocks: [
          {
            heading: "Titular del sitio",
            paragraphs: [
              "Este sitio pertenece a Las Flores Creative Co. Encontrarás nuestra dirección y teléfono al pie de la página, y puedes escribirnos a {email}.",
            ],
          },
          {
            heading: "Propiedad intelectual",
            paragraphs: [
              "Los textos, el diseño, el logotipo y las imágenes de este sitio pertenecen a Las Flores Creative Co o se usan con permiso. No puedes copiarlos ni reutilizarlos sin nuestra autorización por escrito.",
              "Las marcas y los trabajos de clientes que aparecen en los proyectos pertenecen a sus respectivos dueños.",
            ],
          },
          {
            heading: "Enlaces a otros sitios",
            paragraphs: [
              "Este sitio enlaza a páginas de clientes, redes sociales y servicios de correo. No controlamos su contenido ni sus prácticas de privacidad, así que te recomendamos leer sus propias condiciones.",
            ],
          },
          {
            heading: "Responsabilidad",
            paragraphs: [
              "Cuidamos que la información sea correcta, pero puede contener errores o cambiar sin aviso, y no garantizamos que el sitio esté siempre disponible. El contenido es informativo y no constituye una oferta contractual.",
            ],
          },
          {
            heading: "Cambios",
            paragraphs: [
              "Podemos actualizar esta página. La fecha del inicio indica la última versión.",
            ],
          },
        ],
      },
    ],
  },
  en: {
    title: "Legal notice",
    updated: "Last updated: December 25, 2026",
    sections: [
      {
        id: "privacidad",
        title: "Privacy",
        blocks: [
          {
            heading: "Who is responsible",
            paragraphs: [
              "Las Flores Creative Co is responsible for the personal data handled through this site. For any privacy question, write to us at {email}.",
            ],
          },
          {
            heading: "What data we receive",
            paragraphs: [
              "This site has no forms or visitor accounts. We only receive what you choose to send when you write or call us: your name, your email or phone number, and whatever you tell us.",
              "Our hosting provider records technical data about each visit, such as the IP address, the browser and the page requested, to keep the site working and secure.",
              "Google Analytics shows us how the site is used: pages viewed, clicks on outside links, type of device and approximate location.",
            ],
          },
          {
            heading: "How we use it",
            paragraphs: [
              "We use your data to reply to you, prepare proposals, run a project or consider a job application, and visit statistics to improve the site. We don't sell it or use it for advertising.",
              "We do this because you ask us to when you get in touch, and because we have a legitimate interest in answering messages and keeping the site secure.",
            ],
          },
          {
            heading: "Who we share it with",
            paragraphs: [
              "It is handled by the providers we need to do our work: Vercel, which hosts the site; Hostinger, which runs our email; and Google, which measures visits. They may process data in other countries. We may also share it if the law requires us to.",
            ],
          },
          {
            heading: "How long we keep it",
            paragraphs: [
              "We keep your messages for as long as we need to help you and meet our legal obligations. After that, we delete them. You can ask us to delete them sooner.",
            ],
          },
          {
            heading: "Cookies and storage",
            paragraphs: [
              "We use Google Analytics cookies to measure visits. You can block or delete them in your browser settings. We don't use advertising cookies.",
              "The site also saves the language you choose in your browser, only to remember it on your next visit. You can clear it in your browser settings.",
              "There is one session cookie, used only when our team logs in to edit the site.",
            ],
          },
          {
            heading: "Your rights",
            paragraphs: [
              "Depending on the law that applies to you, you can ask to see your data, correct it, delete it, receive a copy or object to its use. Write to us at {email}. You can also complain to the data protection authority in your country.",
            ],
          },
        ],
      },
      {
        id: "legal",
        title: "Terms of use",
        blocks: [
          {
            heading: "Who owns this site",
            paragraphs: [
              "This site belongs to Las Flores Creative Co. Our address and phone number are at the bottom of the page, and you can write to us at {email}.",
            ],
          },
          {
            heading: "Intellectual property",
            paragraphs: [
              "The text, design, logo and images on this site belong to Las Flores Creative Co or are used with permission. You may not copy or reuse them without our written consent.",
              "The brands and client work shown in the projects belong to their respective owners.",
            ],
          },
          {
            heading: "Links to other sites",
            paragraphs: [
              "This site links to client websites, social networks and email services. We don't control their content or privacy practices, so we recommend reading their own terms.",
            ],
          },
          {
            heading: "Liability",
            paragraphs: [
              "We take care to keep the information correct, but it may contain errors or change without notice, and we can't guarantee the site will always be available. The content is for information only and is not a contractual offer.",
            ],
          },
          {
            heading: "Changes",
            paragraphs: [
              "We may update this page. The date at the top shows the latest version.",
            ],
          },
        ],
      },
    ],
  },
};
