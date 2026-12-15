import { getGuides, type GlossaryTerm } from "./data";

export interface RoscoQuestion {
    letter: string;
    question: string;
    answer: string;
    type: "Empieza por" | "Contiene";
}

const ALPHABET: Record<string, string> = {
    es: "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ",
    // O galego non ten Ñ.
    gl: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
};

/**
 * Términos solo para el rosco, tomados del texto de las guías v2.0, para las
 * letras que ningún glosario cubre (J y Ñ en español).
 */
const EXTRA_TERMS: Record<string, GlossaryTerm[]> = {
    es: [
        {
            term: "Juguetes",
            definition: "Productos que, junto con los ascensores o los equipos radioeléctricos, figuran en la legislación de armonización del anexo I: el sistema de IA que sea su componente de seguridad puede ser de alto riesgo (Guía 01).",
        },
        {
            term: "Justicia",
            definition: "Administración de ___ y procesos democráticos: uno de los ámbitos del anexo III en los que determinados sistemas de IA son de alto riesgo (Guía 01).",
        },
        {
            term: "Diseño",
            definition: "El sistema de gestión de la calidad recoge las técnicas y procedimientos para el ___ del sistema de IA de alto riesgo, su control y su verificación (art. 17.1.b, Guía 04).",
        },
        {
            term: "Pestañas",
            definition: "Las 9 partes de la herramienta Excel de checklist de la Guía 16: 5 informativas y 4 operativas.",
        },
    ],
    gl: [],
};

// Helper to normalize strings for comparison (remove accents, lowercase)
export function normalizeAnswer(answer: string): string {
    return (answer || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Remove accents
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, "") // Remove any non-alphanumeric char
        .replace(/\s+/g, " ") // Normalize multiple spaces into single space
        .trim();
}

// Forma en mayúsculas para buscar letras: quita tildes pero conserva la Ñ.
function letterForm(term: string): string {
    return (term || "")
        .toUpperCase()
        .normalize("NFD")
        .replace(/N\u0303/g, "\u00d1")
        .replace(/[\u0300-\u036f]/g, "");
}

export function getRoscoGame(language: string = 'es'): RoscoQuestion[] {
    // 1. Collect all terms from all guides
    const guides = getGuides(language);
    const allTerms = [...guides.flatMap(g => g.glossary || []), ...(EXTRA_TERMS[language] || [])];

    // 2. Remove exact duplicate terms
    const uniqueTermsMap = new Map<string, GlossaryTerm>();
    allTerms.forEach(item => {
        const norm = normalizeAnswer(item.term);
        if (!uniqueTermsMap.has(norm)) {
            uniqueTermsMap.set(norm, item);
        }
    });

    const allUniqueTerms = Array.from(uniqueTermsMap.values());
    
    // 3. IMPORTANT: Filter to only single-word terms for the Rosco game philosophy
    // The game is about guessing ONE word, not a phrase
    const uniqueTerms = allUniqueTerms.filter(t => !t.term.trim().includes(" "));

    const rosco: RoscoQuestion[] = [];
    const alphabetArray = (ALPHABET[language] || ALPHABET.es).split("");

    // Letters that are almost always "Contains" in Spanish game shows or hard to find
    const forceContains = ["\u00d1", "K", "W", "X"];

    for (const letter of alphabetArray) {
        let type: "Empieza por" | "Contiene" = "Empieza por";
        let candidates: GlossaryTerm[] = [];

        // Check if forced to "Contains"
        if (forceContains.includes(letter)) {
            type = "Contiene";
            candidates = uniqueTerms.filter(t =>
                letterForm(t.term).includes(letter)
            );
        } else {
            // Try "Starts with" first
            candidates = uniqueTerms.filter(t =>
                letterForm(t.term).startsWith(letter)
            );

            // If no single-word starting with this letter, fallback to "Contains"
            if (candidates.length === 0) {
                type = "Contiene";
                candidates = uniqueTerms.filter(t =>
                    letterForm(t.term).includes(letter)
                );
            }
        }

        if (candidates.length > 0) {
            // Pick a random one
            const termObj = candidates[Math.floor(Math.random() * candidates.length)];

            rosco.push({
                letter,
                question: termObj.definition,
                answer: termObj.term,
                type: type === "Contiene" && !letterForm(termObj.term).startsWith(letter) ? "Contiene" : "Empieza por"
            });
        }
        // If no word found for a letter, skip it (better for game integrity)
    }

    return rosco;
}
