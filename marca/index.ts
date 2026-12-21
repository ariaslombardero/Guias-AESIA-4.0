import type { Metadata } from "next";
import type { Language } from "@/lib/i18n/types";

// Marca de la aplicación: todo lo que cambia con la identidad está en esta carpeta. Los colores, en marca.css;
// el logotipo de la cabecera, en Logo.tsx; el pie de página, en Pie.tsx. El icono es app/icon.svg.

/** Frase de la portada, debajo del título. */
export const FRASE: Record<Language, string> = {
    es: "Aprende el Reglamento europeo de IA con las guías oficiales",
    gl: "Aprende o Regulamento europeo de IA coas guías oficiais",
    ca: "Aprèn el Reglament europeu d'IA amb les guies oficials",
    eu: "Ikasi IAren Europako Erregelamendua gida ofizialekin",
};

const titulo = "Guías AESIA 4.0 | Arias Lombardero";
const descripcion =
    "Aprende el Reglamento europeo de IA con las 16 guías de la AESIA: resúmenes, tarjetas, cuestionarios y juegos. Recurso educativo no oficial.";
const imagen = "/brand/compartir.png";

/** Título, descripción e imagen al compartir la dirección. */
export const METADATOS: Metadata = {
    metadataBase: new URL("https://guiasaesia.vercel.app"),
    title: titulo,
    description: descripcion,
    authors: [{ name: "Jose Antonio Arias Lombardero", url: "https://ariaslombardero.es/" }],
    keywords: ["Reglamento de IA", "RIA", "AESIA", "guías", "formación", "inteligencia artificial", "Arias Lombardero"],
    openGraph: {
        title: titulo,
        description: descripcion,
        siteName: "Guías AESIA 4.0",
        images: [{ url: imagen, width: 1200, height: 630, alt: "Guías AESIA 4.0, de Arias Lombardero" }],
        locale: "es_ES",
        type: "website",
    },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: [imagen] },
};
