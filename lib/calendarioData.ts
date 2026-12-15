/**
 * Datos del «Reto calendario RIA».
 *
 * Fuente única: Guía 01 de la AESIA, versión 2.0 (17/07/2026), apartado 3.4
 * «Fechas de activación de las obligaciones» (tabla, pág. 23), adaptada al
 * Ómnibus Digital. Los valores «antes del Ómnibus» proceden de la misma tabla
 * en la versión 1.0 (10/12/2025), pág. 22-23.
 */

export const FUENTE_CALENDARIO =
    "Guía 01 de la AESIA (versión 2.0, 17/07/2026), apartado 3.4 «Fechas de activación de las obligaciones».";

import type { Language } from "@/lib/i18n/types";

export interface Hito {
    id: string;
    /** Obligación o tipo de sistema, tal y como lo agrupa la tabla de la guía. */
    titulo: string;
    /** Precisión sobre la fecha de introducción en el mercado o puesta en servicio. */
    detalle: string;
    /** Fecha de cumplimiento mostrada al jugador. */
    fecha: string;
    /** Clave ordenable AAAA-MM. */
    orden: string;
}

export const HITOS: Hito[] = [
    {
        id: "prohibidos",
        titulo: "Prácticas de IA prohibidas",
        detalle: "Se aplican con independencia de cuándo se introdujo el sistema.",
        fecha: "Febrero de 2025",
        orden: "2025-02",
    },
    {
        id: "gpai-despues",
        titulo: "Modelos de IA de uso general (GPAI) nuevos",
        detalle: "Introducidos en el mercado después del 2 de agosto de 2025, o modificados con más de un tercio del entrenamiento sobre un modelo base anterior.",
        fecha: "Agosto de 2026",
        orden: "2026-08",
    },
    {
        id: "transparencia",
        titulo: "Obligaciones de transparencia",
        detalle: "Régimen general de transparencia, para sistemas introducidos antes o después del 2 de agosto de 2026.",
        fecha: "Agosto de 2026",
        orden: "2026-08",
    },
    {
        id: "art50-2-antes",
        titulo: "Transparencia del proveedor (art. 50.2) en sistemas ya existentes",
        detalle: "Sistemas introducidos en el mercado o puestos en servicio antes del 2 de agosto de 2026.",
        fecha: "Diciembre de 2026",
        orden: "2026-12",
    },
    {
        id: "gpai-antes",
        titulo: "Modelos GPAI ya existentes",
        detalle: "Introducidos en el mercado antes del 2 de agosto de 2025.",
        fecha: "Agosto de 2027",
        orden: "2027-08",
    },
    {
        id: "anexo-iii",
        titulo: "Sistemas de alto riesgo del Anexo III",
        detalle: "Introducidos después del 2 de agosto de 2026. Los anteriores solo si sufren cambios significativos.",
        fecha: "Diciembre de 2027",
        orden: "2027-12",
    },
    {
        id: "anexo-i",
        titulo: "Sistemas de alto riesgo del Anexo I",
        detalle: "Introducidos después del 2 de agosto de 2026. Los anteriores solo si sufren cambios significativos.",
        fecha: "Agosto de 2028",
        orden: "2028-08",
    },
    {
        id: "autoridades",
        titulo: "Alto riesgo utilizados por autoridades públicas",
        detalle: "Sistemas introducidos antes del 2 de agosto de 2026.",
        fecha: "Agosto de 2030",
        orden: "2030-08",
    },
];

export interface PreguntaOmnibus {
    id: string;
    pregunta: string;
    opciones: string[];
    correcta: number;
    explicacion: string;
}

/** Fechas que cambiaron entre la versión 1.0 y la 2.0 de la guía 01. */
export const PREGUNTAS_OMNIBUS: PreguntaOmnibus[] = [
    {
        id: "omnibus-anexo-iii",
        pregunta: "Un sistema de alto riesgo del Anexo III que se introduce en el mercado después del 2 de agosto de 2026, ¿desde cuándo debe cumplir las obligaciones del Reglamento?",
        opciones: ["Agosto de 2026", "Diciembre de 2027", "Agosto de 2028", "Agosto de 2030"],
        correcta: 1,
        explicacion: "La versión 1.0 de la guía indicaba agosto de 2026 y señalaba diciembre de 2027 como propuesta del Ómnibus Digital. La versión 2.0 ya fija diciembre de 2027.",
    },
    {
        id: "omnibus-anexo-i",
        pregunta: "¿Y un sistema de alto riesgo del Anexo I (producto regulado por la legislación de armonización) introducido después del 2 de agosto de 2026?",
        opciones: ["Agosto de 2027", "Diciembre de 2027", "Agosto de 2028", "Febrero de 2027"],
        correcta: 2,
        explicacion: "Antes del Ómnibus Digital la fecha era agosto de 2027. La versión 2.0 de la guía la sitúa en agosto de 2028.",
    },
    {
        id: "omnibus-art50",
        pregunta: "Para los sistemas introducidos antes del 2 de agosto de 2026, ¿cuándo se aplican las obligaciones de transparencia del proveedor del art. 50.2?",
        opciones: ["Agosto de 2026", "Febrero de 2027", "Diciembre de 2026", "Agosto de 2027"],
        correcta: 2,
        explicacion: "La versión 1.0 indicaba agosto de 2026, con febrero de 2027 como propuesta del Ómnibus. La versión 2.0 establece diciembre de 2026.",
    },
];

/** Comprueba que el orden elegido es cronológico (los empates valen en cualquier orden). */
export function esOrdenCorrecto(ids: string[]): boolean[] {
    const porId = new Map(HITOS.map((h) => [h.id, h]));
    const ordenados = [...HITOS].sort((a, b) => a.orden.localeCompare(b.orden));
    return ids.map((id, i) => porId.get(id)?.orden === ordenados[i].orden);
}

// --- Galego (tradución non oficial) ---

const FUENTE_CALENDARIO_GL =
    "Guía 01 da AESIA (versión 2.0, 17/07/2026), apartado 3.4 «Datas de activación das obrigas».";

const HITOS_GL: Record<string, Pick<Hito, "titulo" | "detalle" | "fecha">> = {
    prohibidos: {
        titulo: "Prácticas de IA prohibidas",
        detalle: "Aplícanse con independencia de cando se introduciu o sistema.",
        fecha: "Febreiro de 2025",
    },
    "gpai-despues": {
        titulo: "Modelos de IA de uso xeral (GPAI) novos",
        detalle: "Introducidos no mercado despois do 2 de agosto de 2025, ou modificados con máis dun terzo do adestramento sobre un modelo base anterior.",
        fecha: "Agosto de 2026",
    },
    transparencia: {
        titulo: "Obrigas de transparencia",
        detalle: "Réxime xeral de transparencia, para sistemas introducidos antes ou despois do 2 de agosto de 2026.",
        fecha: "Agosto de 2026",
    },
    "art50-2-antes": {
        titulo: "Transparencia do provedor (art. 50.2) en sistemas xa existentes",
        detalle: "Sistemas introducidos no mercado ou postos en servizo antes do 2 de agosto de 2026.",
        fecha: "Decembro de 2026",
    },
    "gpai-antes": {
        titulo: "Modelos GPAI xa existentes",
        detalle: "Introducidos no mercado antes do 2 de agosto de 2025.",
        fecha: "Agosto de 2027",
    },
    "anexo-iii": {
        titulo: "Sistemas de alto risco do anexo III",
        detalle: "Introducidos despois do 2 de agosto de 2026. Os anteriores só se sofren cambios significativos.",
        fecha: "Decembro de 2027",
    },
    "anexo-i": {
        titulo: "Sistemas de alto risco do anexo I",
        detalle: "Introducidos despois do 2 de agosto de 2026. Os anteriores só se sofren cambios significativos.",
        fecha: "Agosto de 2028",
    },
    autoridades: {
        titulo: "Alto risco utilizados por autoridades públicas",
        detalle: "Sistemas introducidos antes do 2 de agosto de 2026.",
        fecha: "Agosto de 2030",
    },
};

const PREGUNTAS_OMNIBUS_GL: Record<string, Pick<PreguntaOmnibus, "pregunta" | "opciones" | "explicacion">> = {
    "omnibus-anexo-iii": {
        pregunta: "Un sistema de alto risco do anexo III que se introduce no mercado despois do 2 de agosto de 2026, desde cando debe cumprir as obrigas do Regulamento?",
        opciones: ["Agosto de 2026", "Decembro de 2027", "Agosto de 2028", "Agosto de 2030"],
        explicacion: "A versión 1.0 da guía indicaba agosto de 2026 e sinalaba decembro de 2027 como proposta do Ómnibus Dixital. A versión 2.0 xa fixa decembro de 2027.",
    },
    "omnibus-anexo-i": {
        pregunta: "E un sistema de alto risco do anexo I (produto regulado pola lexislación de harmonización) introducido despois do 2 de agosto de 2026?",
        opciones: ["Agosto de 2027", "Decembro de 2027", "Agosto de 2028", "Febreiro de 2027"],
        explicacion: "Antes do Ómnibus Dixital a data era agosto de 2027. A versión 2.0 da guía sitúaa en agosto de 2028.",
    },
    "omnibus-art50": {
        pregunta: "Para os sistemas introducidos antes do 2 de agosto de 2026, cando se aplican as obrigas de transparencia do provedor do art. 50.2?",
        opciones: ["Agosto de 2026", "Febreiro de 2027", "Decembro de 2026", "Agosto de 2027"],
        explicacion: "A versión 1.0 indicaba agosto de 2026, con febreiro de 2027 como proposta do Ómnibus. A versión 2.0 establece decembro de 2026.",
    },
};

export function getHitos(language: Language): Hito[] {
    if (language !== "gl") return HITOS;
    return HITOS.map((h) => ({ ...h, ...HITOS_GL[h.id] }));
}

export function getPreguntasOmnibus(language: Language): PreguntaOmnibus[] {
    if (language !== "gl") return PREGUNTAS_OMNIBUS;
    return PREGUNTAS_OMNIBUS.map((q) => ({ ...q, ...PREGUNTAS_OMNIBUS_GL[q.id] }));
}

export function getFuenteCalendario(language: Language): string {
    return language === "gl" ? FUENTE_CALENDARIO_GL : FUENTE_CALENDARIO;
}
