"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarClock, Check, X, RotateCcw, ArrowRight, Trophy, Undo2, Play } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
    getHitos,
    getPreguntasOmnibus,
    getFuenteCalendario,
    esOrdenCorrecto,
    type Hito,
} from "@/lib/calendarioData";
import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

const TEXT = {
    es: {
        title: "Reto calendario RIA",
        intro: "Pon a prueba lo que sabes sobre las fechas de aplicación del Reglamento de IA tras el Ómnibus Digital.",
        round1Help: "Ronda 1: toca los hitos en orden cronológico, del primero que se aplica al último. Si te equivocas al colocar uno, tócalo de nuevo para devolverlo.",
        round2Help: "Ronda 2: ¿qué fechas cambió el Ómnibus Digital?",
        finalTitle: "Resultado final",
        round1: "Ronda 1:",
        round1Desc: (n: number) => `coloca ${n} hitos en orden cronológico, del primero que se aplica al último.`,
        round2: "Ronda 2:",
        round2Desc: (n: number) => `${n} preguntas sobre las fechas que cambiaron respecto a la versión anterior de las guías.`,
        start: "Empezar",
        pending: "Hitos por colocar",
        allPlaced: "Has colocado todos los hitos. Comprueba tu línea temporal.",
        timeline: "Tu línea temporal",
        firstHint: "Empieza por el hito que se aplica antes.",
        check: "Comprobar orden",
        nextRound: "Siguiente ronda",
        placed: (ok: number, n: number) => `${ok} de ${n} hitos en su sitio. Orden correcto:`,
        ties: "Los hitos con la misma fecha valen en cualquier orden.",
        question: (i: number, n: number) => `Pregunta ${i} de ${n}`,
        nextQuestion: "Siguiente pregunta",
        seeResult: "Ver resultado",
        perfect: "Calendario dominado: conoces las fechas tras el Ómnibus Digital.",
        retry: "Repasa la guía 01 y vuelve a intentarlo.",
        again: "Jugar de nuevo",
        toGuide: "Ir a la guía 01",
        source: "Fuente:",
    },
    gl: {
        title: "Reto calendario RIA",
        intro: "Pon a proba o que sabes sobre as datas de aplicación do Regulamento de IA tras o Ómnibus Dixital.",
        round1Help: "Rolda 1: toca os fitos en orde cronolóxica, do primeiro que se aplica ao último. Se te equivocas ao colocar un, tócao de novo para devolvelo.",
        round2Help: "Rolda 2: que datas cambiou o Ómnibus Dixital?",
        finalTitle: "Resultado final",
        round1: "Rolda 1:",
        round1Desc: (n: number) => `coloca ${n} fitos en orde cronolóxica, do primeiro que se aplica ao último.`,
        round2: "Rolda 2:",
        round2Desc: (n: number) => `${n} preguntas sobre as datas que cambiaron respecto á versión anterior das guías.`,
        start: "Comezar",
        pending: "Fitos por colocar",
        allPlaced: "Colocaches todos os fitos. Comproba a túa liña temporal.",
        timeline: "A túa liña temporal",
        firstHint: "Comeza polo fito que se aplica antes.",
        check: "Comprobar a orde",
        nextRound: "Seguinte rolda",
        placed: (ok: number, n: number) => `${ok} de ${n} fitos no seu sitio. Orde correcta:`,
        ties: "Os fitos coa mesma data valen en calquera orde.",
        question: (i: number, n: number) => `Pregunta ${i} de ${n}`,
        nextQuestion: "Seguinte pregunta",
        seeResult: "Ver o resultado",
        perfect: "Calendario dominado: coñeces as datas tras o Ómnibus Dixital.",
        retry: "Repasa a guía 01 e volve intentalo.",
        again: "Xogar de novo",
        toGuide: "Ir á guía 01",
        source: "Fonte:",
    },
};

type Fase = "inicio" | "ordenar" | "revision" | "omnibus" | "final";

function barajar<T>(lista: T[]): T[] {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

export default function CalendarioGame() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const HITOS = useMemo(() => getHitos(language), [language]);
    const PREGUNTAS_OMNIBUS = useMemo(() => getPreguntasOmnibus(language), [language]);
    // Los hitos colocados se guardan como objetos: se muestran siempre en el idioma activo.
    const ver = (hito: Hito) => HITOS.find((h) => h.id === hito.id) ?? hito;
    const [fase, setFase] = useState<Fase>("inicio");
    // Se baraja al pulsar «Empezar», en el cliente, para evitar diferencias de hidratación.
    const [pendientes, setPendientes] = useState<Hito[]>([]);
    const [colocados, setColocados] = useState<Hito[]>([]);
    const [aciertosOrden, setAciertosOrden] = useState(0);
    const [pregunta, setPregunta] = useState(0);
    const [elegida, setElegida] = useState<number | null>(null);
    const [aciertosOmnibus, setAciertosOmnibus] = useState(0);

    const resultado = useMemo(() => esOrdenCorrecto(colocados.map((h) => h.id)), [colocados]);
    const ordenCorrecto = useMemo(() => [...HITOS].sort((a, b) => a.orden.localeCompare(b.orden)), [HITOS]);

    const colocar = (hito: Hito) => {
        if (fase !== "ordenar") return;
        setPendientes((p) => p.filter((h) => h.id !== hito.id));
        setColocados((c) => [...c, hito]);
    };

    const devolver = (hito: Hito) => {
        if (fase !== "ordenar") return;
        setColocados((c) => c.filter((h) => h.id !== hito.id));
        setPendientes((p) => [...p, hito]);
    };

    const comprobar = () => {
        setAciertosOrden(resultado.filter(Boolean).length);
        setFase("revision");
    };

    const responder = (indice: number) => {
        if (elegida !== null) return;
        setElegida(indice);
        if (indice === PREGUNTAS_OMNIBUS[pregunta].correcta) setAciertosOmnibus((a) => a + 1);
    };

    const siguientePregunta = () => {
        if (pregunta + 1 < PREGUNTAS_OMNIBUS.length) {
            setPregunta((p) => p + 1);
            setElegida(null);
        } else {
            setFase("final");
        }
    };

    const reiniciar = () => {
        setPendientes(barajar(HITOS));
        setColocados([]);
        setAciertosOrden(0);
        setPregunta(0);
        setElegida(null);
        setAciertosOmnibus(0);
        setFase("ordenar");
    };

    const total = HITOS.length + PREGUNTAS_OMNIBUS.length;
    const puntos = aciertosOrden + aciertosOmnibus;

    return (
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
                <div className="inline-flex p-3 rounded-2xl bg-amber-50 dark:bg-amber-500/10 mb-4">
                    <CalendarClock className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-3">
                    {tx.title}
                </h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    {fase === "inicio"
                        ? tx.intro
                        : fase === "ordenar" || fase === "revision"
                        ? tx.round1Help
                        : fase === "omnibus"
                            ? tx.round2Help
                            : tx.finalTitle}
                </p>
            </div>

            {fase === "inicio" && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60"
                >
                    <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside">
                        <li>
                            <span className="font-semibold">{tx.round1}</span> {tx.round1Desc(HITOS.length)}
                        </li>
                        <li>
                            <span className="font-semibold">{tx.round2}</span> {tx.round2Desc(PREGUNTAS_OMNIBUS.length)}
                        </li>
                    </ol>
                    <button
                        onClick={reiniciar}
                        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
                    >
                        <Play className="w-4 h-4" /> {tx.start}
                    </button>
                </motion.div>
            )}

            {(fase === "ordenar" || fase === "revision") && (
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Hitos por colocar */}
                    <section aria-label={tx.pending}>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
                            {tx.pending} ({pendientes.length})
                        </h2>
                        <div className="space-y-3">
                            <AnimatePresence>
                                {pendientes.map((hito) => (
                                    <motion.button
                                        key={hito.id}
                                        layout
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: 40 }}
                                        onClick={() => colocar(hito)}
                                        className="w-full text-left p-4 rounded-xl border bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-700/60 hover:border-amber-400 dark:hover:border-amber-500/60 hover:shadow-md transition-all"
                                    >
                                        <p className="font-semibold text-slate-800 dark:text-white text-sm">{ver(hito).titulo}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{ver(hito).detalle}</p>
                                    </motion.button>
                                ))}
                            </AnimatePresence>
                            {pendientes.length === 0 && fase === "ordenar" && (
                                <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                                    {tx.allPlaced}
                                </p>
                            )}
                        </div>
                    </section>

                    {/* Línea temporal */}
                    <section aria-label={tx.timeline}>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
                            {tx.timeline}
                        </h2>
                        <ol className="relative border-l-2 border-amber-200 dark:border-amber-500/30 ml-3 space-y-3">
                            {colocados.map((hito, i) => {
                                const ok = resultado[i];
                                return (
                                    <li key={hito.id} className="ml-5">
                                        <span
                                            className={cn(
                                                "absolute -left-[11px] mt-4 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold",
                                                fase === "revision"
                                                    ? ok
                                                        ? "bg-emerald-500 border-emerald-500 text-white"
                                                        : "bg-rose-500 border-rose-500 text-white"
                                                    : "bg-white dark:bg-slate-900 border-amber-400 text-amber-600"
                                            )}
                                        >
                                            {fase === "revision" ? (ok ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />) : i + 1}
                                        </span>
                                        <button
                                            onClick={() => devolver(hito)}
                                            disabled={fase !== "ordenar"}
                                            className={cn(
                                                "w-full text-left p-4 rounded-xl border transition-all",
                                                fase === "revision"
                                                    ? ok
                                                        ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30"
                                                        : "bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30"
                                                    : "bg-amber-50/60 dark:bg-amber-500/5 border-amber-200 dark:border-amber-500/30 hover:border-amber-400"
                                            )}
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <p className="font-semibold text-slate-800 dark:text-white text-sm">{ver(hito).titulo}</p>
                                                {fase === "ordenar" && <Undo2 className="w-4 h-4 text-slate-400 shrink-0" />}
                                            </div>
                                            {fase === "revision" && (
                                                <p className="text-xs mt-1 font-mono text-slate-600 dark:text-slate-300">
                                                    {ver(hito).fecha}
                                                </p>
                                            )}
                                        </button>
                                    </li>
                                );
                            })}
                            {colocados.length === 0 && (
                                <li className="ml-5 text-sm text-slate-500 dark:text-slate-400 italic py-4">
                                    {tx.firstHint}
                                </li>
                            )}
                        </ol>

                        <div className="mt-6 flex flex-wrap gap-3">
                            {fase === "ordenar" && (
                                <button
                                    onClick={comprobar}
                                    disabled={pendientes.length > 0}
                                    className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors"
                                >
                                    {tx.check}
                                </button>
                            )}
                            {fase === "revision" && (
                                <button
                                    onClick={() => setFase("omnibus")}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
                                >
                                    {tx.nextRound} <ArrowRight className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {fase === "revision" && (
                            <div className="mt-6 p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60">
                                <p className="text-sm font-semibold text-slate-800 dark:text-white mb-2">
                                    {tx.placed(aciertosOrden, HITOS.length)}
                                </p>
                                <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-1 list-decimal list-inside">
                                    {ordenCorrecto.map((h) => (
                                        <li key={h.id}>
                                            <span className="font-mono">{h.fecha}</span>: {h.titulo}
                                        </li>
                                    ))}
                                </ol>
                                <p className="text-[11px] text-slate-500 dark:text-slate-500 mt-3">
                                    {tx.ties}
                                </p>
                            </div>
                        )}
                    </section>
                </div>
            )}

            {fase === "omnibus" && (
                <motion.div
                    key={pregunta}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60"
                >
                    <p className="text-xs font-mono text-slate-500 mb-2">
                        {tx.question(pregunta + 1, PREGUNTAS_OMNIBUS.length)}
                    </p>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-5">
                        {PREGUNTAS_OMNIBUS[pregunta].pregunta}
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {PREGUNTAS_OMNIBUS[pregunta].opciones.map((opcion, i) => {
                            const esCorrecta = i === PREGUNTAS_OMNIBUS[pregunta].correcta;
                            return (
                                <button
                                    key={opcion}
                                    onClick={() => responder(i)}
                                    disabled={elegida !== null}
                                    className={cn(
                                        "p-3 rounded-xl border text-sm font-medium transition-all text-left",
                                        elegida === null
                                            ? "border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-700 dark:text-slate-200"
                                            : esCorrecta
                                                ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                                                : i === elegida
                                                    ? "border-rose-400 bg-rose-50 dark:bg-rose-500/10 text-rose-800 dark:text-rose-300"
                                                    : "border-slate-200 dark:border-slate-700 text-slate-400"
                                    )}
                                >
                                    {opcion}
                                </button>
                            );
                        })}
                    </div>
                    {elegida !== null && (
                        <div className="mt-5">
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                {PREGUNTAS_OMNIBUS[pregunta].explicacion}
                            </p>
                            <button
                                onClick={siguientePregunta}
                                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
                            >
                                {pregunta + 1 < PREGUNTAS_OMNIBUS.length ? tx.nextQuestion : tx.seeResult}
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </motion.div>
            )}

            {fase === "final" && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-xl mx-auto text-center p-8 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/60"
                >
                    <Trophy className="w-10 h-10 mx-auto text-amber-500 mb-3" />
                    <p className="text-4xl font-black text-slate-900 dark:text-white">
                        {puntos} / {total}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 mt-2">
                        {puntos === total
                            ? tx.perfect
                            : tx.retry}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <button
                            onClick={reiniciar}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors"
                        >
                            <RotateCcw className="w-4 h-4" /> {tx.again}
                        </button>
                        <Link
                            href="/guides/01"
                            className="px-5 py-2.5 rounded-full border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            {tx.toGuide}
                        </Link>
                    </div>
                </motion.div>
            )}

            <p className="text-center text-[11px] text-slate-500 dark:text-slate-500 mt-10">
                {tx.source} {getFuenteCalendario(language)}
            </p>
        </div>
    );
}
