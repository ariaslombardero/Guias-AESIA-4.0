// Comprueba la coherencia del contenido de las guías (lib/data/guias/NN.json).
// Uso: node scripts/validar-datos.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const dirGuias = join(raiz, "lib", "data", "guias");

const errores = [];
const avisos = [];
const error = (g, m) => errores.push(`[${g}] ${m}`);
const aviso = (g, m) => avisos.push(`[${g}] ${m}`);

// Componentes registrados en el WidgetMap de GuideContent.tsx
const guideContent = readFileSync(join(raiz, "components", "GuideContent.tsx"), "utf8");
const bloqueMapa = guideContent.match(/WidgetMap[^{]*\{([\s\S]*?)\n\}/);
const componentes = new Set(
    bloqueMapa ? [...bloqueMapa[1].matchAll(/^\s*['"]?(\w+)['"]?\s*[:,]/gm)].map((m) => m[1]) : []
);
if (componentes.size === 0) errores.push("No se ha podido leer el WidgetMap de GuideContent.tsx");

// Frases que no deben quedar tras la actualización a la versión 2.0
const listaNegra = [
    /pendiente(s)? del [ÓO]mnibus/i,
    /propuesta del [ÓO]mnibus/i,
    /acto de ejecuci[óo]n[^.]{0,80}2 de febrero de 2026/i,
    /art(ículo|\.)\s*10\.5/i,
    /agosto de 2027[^.]{0,60}Anexo I\b/i,
    /Anexo II\s*A\b/,
];

const archivos = readdirSync(dirGuias).filter((f) => /^\d\d\.json$/.test(f)).sort();
if (archivos.length !== 16) error("--", `Se esperaban 16 guías y hay ${archivos.length}`);

const usosComponente = new Map();
const glosarioTotal = [];

for (const archivo of archivos) {
    const id = archivo.slice(0, 2);
    let g;
    try {
        g = JSON.parse(readFileSync(join(dirGuias, archivo), "utf8"));
    } catch (e) {
        error(id, `JSON no válido: ${e.message}`);
        continue;
    }

    if (g.id !== id) error(id, `id interno "${g.id}" no coincide con el archivo`);
    for (const campo of ["title", "summary"]) if (!g[campo]?.trim()) error(id, `${campo} vacío`);

    if (!/^https:\/\/aesia\.digital\.gob\.es\/storage\/media\/\d\d-[a-z0-9-]+\.pdf$/.test(g.pdfUrl || ""))
        error(id, `pdfUrl con formato inesperado: ${g.pdfUrl}`);
    else if (/-\d{6,}\.pdf$/.test(g.pdfUrl)) error(id, `pdfUrl con sufijo numérico: ${g.pdfUrl}`);

    // Flashcards
    const fc = g.flashcards || [];
    if (fc.length < 8) error(id, `solo ${fc.length} flashcards`);
    const frentes = new Set();
    fc.forEach((f, i) => {
        if (!f.front?.trim() || !f.back?.trim()) error(id, `flashcard ${i + 1} vacía`);
        const k = f.front?.trim().toLowerCase();
        if (frentes.has(k)) error(id, `flashcard duplicada: "${f.front}"`);
        frentes.add(k);
    });

    // Quiz
    const quiz = g.quiz || [];
    if (quiz.length < 8) error(id, `solo ${quiz.length} preguntas`);
    const posiciones = [0, 0, 0, 0];
    quiz.forEach((q, i) => {
        if (!q.question?.trim()) error(id, `pregunta ${i + 1} vacía`);
        if (!Array.isArray(q.options) || q.options.length !== 4)
            error(id, `pregunta ${i + 1}: ${q.options?.length} opciones (se esperan 4)`);
        else {
            if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4)
                error(id, `pregunta ${i + 1}: opciones repetidas`);
            q.options.forEach((o, j) => !o?.trim() && error(id, `pregunta ${i + 1}: opción ${j + 1} vacía`));
        }
        if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3)
            error(id, `pregunta ${i + 1}: correctAnswer fuera de rango (${q.correctAnswer})`);
        else posiciones[q.correctAnswer]++;
    });
    if (quiz.length && Math.max(...posiciones) > quiz.length * 0.6)
        aviso(id, `respuestas correctas concentradas en una posición: ${posiciones.join("/")}`);

    // Índice de contenidos y componentes
    (g.contentIndex || []).forEach((s, i) => {
        if (!s.title?.trim() || !s.content?.trim()) error(id, `sección ${i + 1} sin título o contenido`);
        if (s.componentId) {
            if (!componentes.has(s.componentId)) error(id, `componentId desconocido: ${s.componentId}`);
            usosComponente.set(s.componentId, [...(usosComponente.get(s.componentId) || []), id]);
        }
    });

    // Glosario
    const terminos = new Set();
    (g.glossary || []).forEach((t, i) => {
        if (!t.term?.trim() || !t.definition?.trim()) error(id, `término ${i + 1} del glosario vacío`);
        const k = t.term?.trim().toLowerCase();
        if (terminos.has(k)) error(id, `término duplicado: "${t.term}"`);
        terminos.add(k);
        glosarioTotal.push(t);
    });
    if (g.glossary?.length && !["official", "didactic"].includes(g.glossaryType))
        error(id, `glossaryType no válido: ${g.glossaryType}`);

    // Lista negra
    // Las opciones incorrectas del quiz pueden recoger a propósito datos superados (distractores).
    const texto = JSON.stringify({
        ...g,
        quiz: quiz.map((q) => ({ question: q.question, correcta: q.options?.[q.correctAnswer] })),
    });
    // Se admiten las menciones que explican el cambio («desaparece…», «ya no…», «en lugar del…»).
    const explicaCambio = /(desaparece|ya no|en lugar de|suprimid|antiguo|sustituy|antes del [ÓO]mnibus)/i;
    for (const re of listaNegra) {
        const global = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
        for (const m of texto.matchAll(global)) {
            const antes = texto.slice(Math.max(0, m.index - 60), m.index);
            if (!explicaCambio.test(antes)) error(id, `texto obsoleto: «${m[0]}»`);
        }
    }
}

// Componentes visuales sin usar
for (const c of componentes) if (!usosComponente.has(c)) aviso("--", `componente sin usar: ${c}`);

// Cobertura del rosco (términos de una sola palabra)
const quitarTildes = (s) =>
    s.toUpperCase().normalize("NFD").replace(/Ñ/g, "Ñ").replace(/[̀-ͯ]/g, "");
// Términos solo para el rosco definidos en lib/pasapalabraData.ts (bloque «es»)
const pasapalabra = readFileSync(join(raiz, "lib", "pasapalabraData.ts"), "utf8");
const bloqueExtra = pasapalabra.match(/EXTRA_TERMS[\s\S]*?\bes: \[([\s\S]*?)\n    \],/);
const extras = bloqueExtra ? [...bloqueExtra[1].matchAll(/term: "([^"]+)"/g)].map((m) => ({ term: m[1] })) : [];
const unaPalabra = [...new Map([...glosarioTotal, ...extras].map((t) => [t.term.trim().toLowerCase(), t])).values()]
    .filter((t) => !t.term.trim().includes(" "))
    .map((t) => quitarTildes(t.term));
const sinLetra = [..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"].filter((l) => !unaPalabra.some((t) => t.includes(l)));
const soloContiene = [..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"].filter(
    (l) => !sinLetra.includes(l) && !unaPalabra.some((t) => t.startsWith(l))
);

console.log(`Guías: ${archivos.length}. Términos de una palabra para el rosco: ${unaPalabra.length}.`);
console.log(`Rosco: letras sin término: ${sinLetra.join(" ") || "ninguna"}; solo «contiene»: ${soloContiene.join(" ") || "ninguna"}.`);
if (avisos.length) console.log(`\nAvisos (${avisos.length}):\n  ` + avisos.join("\n  "));
if (errores.length) {
    console.error(`\nErrores (${errores.length}):\n  ` + errores.join("\n  "));
    process.exit(1);
}
console.log("\nSin errores.");
