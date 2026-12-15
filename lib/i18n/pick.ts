import { Language } from "./types";

/** Devuelve la variante gallega si el idioma activo es «gl»; en cualquier otro caso, la española. */
export function pick<T>(language: Language, variants: { es: T; gl: T }): T {
    return language === "gl" ? variants.gl : variants.es;
}
