"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

type Category = "prohibited" | "high" | "transparency" | "rest";

// Ejemplos y categorías según la Guía 01 de la AESIA, v2.0, apartado 2.3.
const EXAMPLES: { category: Category; es: string; gl: string }[] = [
    { category: "rest", es: "Un filtro de spam para el correo electrónico", gl: "Un filtro de spam para o correo electrónico" },
    { category: "transparency", es: "Un chatbot de atención al cliente", gl: "Un chatbot de atención á clientela" },
    { category: "prohibited", es: "Un sistema de puntuación social que perjudica a personas en ámbitos ajenos al observado", gl: "Un sistema de puntuación social que prexudica persoas en ámbitos alleos ao observado" },
    { category: "high", es: "Un software para seleccionar currículos en una empresa", gl: "Un software para seleccionar currículos nunha empresa" },
    { category: "transparency", es: "Un generador de ultrafalsificaciones (deep fakes)", gl: "Un xerador de ultrafalsificacións (deep fakes)" },
    { category: "high", es: "Un sistema de IA que es componente de seguridad de un ascensor", gl: "Un sistema de IA que é compoñente de seguridade dun ascensor" },
    { category: "prohibited", es: "Un sistema que manipula de forma subliminal el comportamiento y puede causar daños", gl: "Un sistema que manipula de forma subliminal o comportamento e pode causar danos" },
    { category: "rest", es: "La IA de un videojuego", gl: "A IA dun videoxogo" },
];

const LEVELS: { id: Category; color: string; border: string }[] = [
    { id: "prohibited", color: "bg-red-100 hover:bg-red-200 text-red-700 font-bold", border: "border-red-400" },
    { id: "high", color: "bg-orange-100 hover:bg-orange-200 text-orange-700 font-bold", border: "border-orange-400" },
    { id: "transparency", color: "bg-yellow-100 hover:bg-yellow-200 text-yellow-700 font-bold", border: "border-yellow-400" },
    { id: "rest", color: "bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-bold", border: "border-emerald-400" },
];

const TEXT = {
    es: {
        labels: { prohibited: "Prohibido", high: "Alto", transparency: "Transparencia", rest: "Resto" } as Record<Category, string>,
        done: "🏆 ¡Actividad completada!",
        identified: "Has conseguido identificar:",
        source: "Fuente: Guía 01 de la AESIA, v2.0, apartado 2.3",
        restart: "Reiniciar",
        heading: "Clasificador de riesgos",
        correct: "¡Correcto!",
        incorrect: "Incorrecto",
    },
    gl: {
        labels: { prohibited: "Prohibido", high: "Alto", transparency: "Transparencia", rest: "Resto" } as Record<Category, string>,
        done: "🏆 Actividade completada!",
        identified: "Conseguiches identificar:",
        source: "Fonte: Guía 01 da AESIA, v2.0, apartado 2.3",
        restart: "Reiniciar",
        heading: "Clasificador de riscos",
        correct: "Correcto!",
        incorrect: "Incorrecto",
    },
};

export function RiskClassifier() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const examples = EXAMPLES.map(e => ({ category: e.category, text: pick(language, e) }));
    const [currentExample, setCurrentExample] = useState(0);
    const [status, setStatus] = useState<"pending" | "correct" | "incorrect">("pending");
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    const handleAnswer = (level: Category) => {
        if (finished) return;

        const correctCategory = examples[currentExample].category;

        const isCorrect = level === correctCategory;

        if (isCorrect) {
            setStatus("correct");
            setScore(prev => prev + 1);
        } else {
            setStatus("incorrect");
        }

        setTimeout(() => {
            if (currentExample < examples.length - 1) {
                setCurrentExample(prev => prev + 1);
                setStatus("pending");
            } else {
                setFinished(true);
            }
        }, 1200);
    };

    if (finished) {
        return (
            <div className="my-8 max-w-lg mx-auto p-8 bg-blue-50 text-center rounded-xl border border-blue-200 shadow-md">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">{tx.done}</h3>
                <p className="text-lg text-blue-700 mb-2 font-medium">
                    {tx.identified}
                </p>
                <div className="text-5xl font-black text-blue-600 mb-4">{score} / {examples.length}</div>
                <p className="text-sm text-blue-500 italic">{tx.source}</p>
                <button
                    onClick={() => {
                        setScore(0);
                        setCurrentExample(0);
                        setFinished(false);
                    }}
                    className="mt-6 px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                >
                    {tx.restart}
                </button>
            </div>
        );
    }

    return (
        <div className="my-8 max-w-lg mx-auto bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-slate-100">
                <motion.div
                    className="h-full bg-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentExample) / examples.length) * 100}%` }}
                />
            </div>

            <div className="p-8 pb-4">
                <h3 className="text-sm uppercase tracking-wider text-slate-400 font-bold mb-2 text-center">
                    {tx.heading}
                </h3>
                <div className="h-24 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.h4
                            key={currentExample}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-xl font-bold text-slate-800 text-center leading-snug"
                        >
                            «{examples[currentExample].text}»
                        </motion.h4>
                    </AnimatePresence>
                </div>

                <div className="flex justify-center mt-2 mb-6 h-6">
                    {status === "correct" && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-full text-sm">
                            <Check className="w-4 h-4 mr-1" /> {tx.correct}
                        </motion.span>
                    )}
                    {status === "incorrect" && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center text-red-600 font-bold bg-red-50 px-3 py-1 rounded-full text-sm">
                            <X className="w-4 h-4 mr-1" /> {tx.incorrect} ({tx.labels[examples[currentExample].category]})
                        </motion.span>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 p-6 bg-slate-50 border-t border-slate-100">
                {LEVELS.map((level) => (
                    <button
                        key={level.id}
                        onClick={() => handleAnswer(level.id)}
                        disabled={status !== "pending"}
                        className={`py-3 px-4 rounded-lg border-2 ${level.border} ${level.color} transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-sm`}
                    >
                        {tx.labels[level.id]}
                    </button>
                ))}
            </div>
        </div>
    );
}
