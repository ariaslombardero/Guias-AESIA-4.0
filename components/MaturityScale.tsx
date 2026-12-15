"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gauge } from "lucide-react";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

// Escala de madurez y plan de adaptación del Manual de checklist (Guía 16 de la AESIA, v1.1, 30/06/2026), apartado 3.6.
const levels_ES = [
    { code: "L1", label: "No documentada ni implementada", plan: "01. Documentar e implementar", bg: "bg-red-500" },
    { code: "L2", label: "Documentación en curso y no implementada", plan: "01. Documentar e implementar", bg: "bg-red-400" },
    { code: "L3", label: "Documentada y no implementada", plan: "02. Implementar", bg: "bg-orange-500" },
    { code: "L4", label: "Documentada e implementación en curso", plan: "02. Implementar", bg: "bg-amber-500" },
    { code: "L5", label: "Documentada e implementada", plan: "03. Adaptación completa", bg: "bg-emerald-500" },
    { code: "L6", label: "No documentada e implementada", plan: "04. Documentar", bg: "bg-yellow-500" },
    { code: "L7", label: "Documentación en curso e implementada", plan: "04. Documentar", bg: "bg-lime-500" },
    { code: "L8", label: "Medida no necesaria en mi sistema", plan: "05. Ninguna adaptación requerida", bg: "bg-sky-500" },
];

const levels_GL = [
    { code: "L1", label: "Non documentada nin implantada", plan: "01. Documentar e implantar", bg: "bg-red-500" },
    { code: "L2", label: "Documentación en curso e non implantada", plan: "01. Documentar e implantar", bg: "bg-red-400" },
    { code: "L3", label: "Documentada e non implantada", plan: "02. Implantar", bg: "bg-orange-500" },
    { code: "L4", label: "Documentada e implantación en curso", plan: "02. Implantar", bg: "bg-amber-500" },
    { code: "L5", label: "Documentada e implantada", plan: "03. Adaptación completa", bg: "bg-emerald-500" },
    { code: "L6", label: "Non documentada e implantada", plan: "04. Documentar", bg: "bg-yellow-500" },
    { code: "L7", label: "Documentación en curso e implantada", plan: "04. Documentar", bg: "bg-lime-500" },
    { code: "L8", label: "Medida non necesaria no meu sistema", plan: "05. Ningunha adaptación requirida", bg: "bg-sky-500" },
];

const TEXT = {
    "es": {
        "heading": "Nivel de madurez y plan de adaptación",
        "hint": "Selecciona el nivel que asignarías a una medida en la pestaña «Autoeval MG» para ver qué acción propone el plan de adaptación.",
        "maturity": "Nivel de madurez",
        "plan": "Plan de adaptación",
        "source": "Fuente: Manual de checklist (Guía 16), v1.1. Las hojas Excel publicadas usan 9 niveles: añaden «L3. No documentada e implementación en curso» y desplazan la numeración siguiente."
    },
    "gl": {
        "heading": "Nivel de madurez e plan de adaptación",
        "hint": "Selecciona o nivel que lle asignarías a unha medida na lapela «Autoaval MG» para ver que acción propón o plan de adaptación.",
        "maturity": "Nivel de madurez",
        "plan": "Plan de adaptación",
        "source": "Fonte: Manual de checklist (Guía 16), v1.1. As follas Excel publicadas usan 9 niveis: engaden «L3. Non documentada e implantación en curso» e desprazan a numeración seguinte."
    }
};

export function MaturityScale() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const levels = pick(language, { es: levels_ES, gl: levels_GL });
    const [selected, setSelected] = useState(0);
    const level = levels[selected];

    return (
        <div className="my-8 max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-1 flex items-center justify-center gap-2">
                <Gauge className="w-5 h-5 text-indigo-500" />
                {tx.heading}
            </h3>
            <p className="text-xs text-slate-500 mb-5 text-center">
                {tx.hint}
            </p>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-5">
                {levels.map((lvl, i) => (
                    <button
                        key={lvl.code}
                        onClick={() => setSelected(i)}
                        aria-pressed={selected === i}
                        className={`py-2 rounded-lg text-sm font-bold border-2 transition-all ${selected === i
                            ? `${lvl.bg} text-white border-transparent scale-105 shadow`
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400"
                            }`}
                    >
                        {lvl.code}
                    </button>
                ))}
            </div>

            <motion.div
                key={selected}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-50 border border-slate-200 p-5 rounded-xl text-center"
            >
                <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">{tx.maturity}</div>
                <h4 className="text-lg font-bold text-slate-800 mb-4">{level.code}. {level.label}</h4>
                <div className="text-xs uppercase tracking-wider text-slate-500 mb-1">{tx.plan}</div>
                <div className={`inline-block px-4 py-2 rounded-lg text-white font-bold ${level.bg}`}>{level.plan}</div>
            </motion.div>

            <p className="mt-4 text-xs text-slate-500 text-center">
                {tx.source}
            </p>
        </div>
    );
}
