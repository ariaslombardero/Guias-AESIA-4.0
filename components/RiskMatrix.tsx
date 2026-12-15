"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

// Escalas de ejemplo de la Guía 05 (apartado 4.4): impacto 1-5 y probabilidad 1-3.
// Valor del riesgo = probabilidad × impacto (máximo 15).
const IMPACT_LABELS_ES = ["Muy bajo o inexistente", "Bajo", "Medio", "Alto", "Muy alto o crítico"];

const IMPACT_LABELS_GL = ["Moi baixo ou inexistente", "Baixo", "Medio", "Alto", "Moi alto ou crítico"];
const PROBABILITY_LABELS_ES = ["Improbable", "Probable", "Muy probable"];

const PROBABILITY_LABELS_GL = ["Improbable", "Probable", "Moi probable"];
const MAX_RISK = 15;

const TEXT = {
    "es": {
        "appetite": "Apetito al riesgo",
        "less": "Reducir apetito al riesgo",
        "more": "Aumentar apetito al riesgo",
        "axes": "Probabilidad ↓ / Impacto →",
        "example": "Ejemplo de la guía: revelación de datos personales de empleados, probabilidad 3 × impacto 4 = 12, por encima de un apetito al riesgo de 4. Tras implantar un control de accesos (RBAC), el riesgo baja a 4. Selecciona una celda y ajusta el apetito al riesgo."
    },
    "gl": {
        "appetite": "Apetito de risco",
        "less": "Reducir o apetito de risco",
        "more": "Aumentar o apetito de risco",
        "axes": "Probabilidade ↓ / Impacto →",
        "example": "Exemplo da guía: revelación de datos persoais de empregados, probabilidade 3 × impacto 4 = 12, por riba dun apetito de risco de 4. Tras implantar un control de accesos (RBAC), o risco baixa a 4. Selecciona unha cela e axusta o apetito de risco."
    }
};

export function RiskMatrix() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const IMPACT_LABELS = pick(language, { es: IMPACT_LABELS_ES, gl: IMPACT_LABELS_GL });
    const PROBABILITY_LABELS = pick(language, { es: PROBABILITY_LABELS_ES, gl: PROBABILITY_LABELS_GL });
    // Apetito al riesgo del ejemplo de la guía: 4 sobre 15.
    const [appetite, setAppetite] = useState(4);
    const [selected, setSelected] = useState<{ p: number; i: number } | null>(null);

    const selectedValue = selected ? selected.p * selected.i : null;
    const exceeds = selectedValue !== null && selectedValue > appetite;

    return (
        <div className="w-full py-8 space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-slate-300">
                <span className="font-bold uppercase tracking-widest text-xs text-slate-400">{tx.appetite}</span>
                <button
                    type="button"
                    aria-label={tx.less}
                    onClick={() => setAppetite((a) => Math.max(1, a - 1))}
                    className="p-1 rounded border border-slate-600 hover:border-indigo-400"
                >
                    <Minus className="w-4 h-4" />
                </button>
                <span className="font-mono text-lg text-white w-14 text-center">{appetite} / {MAX_RISK}</span>
                <button
                    type="button"
                    aria-label={tx.more}
                    onClick={() => setAppetite((a) => Math.min(MAX_RISK, a + 1))}
                    className="p-1 rounded border border-slate-600 hover:border-indigo-400"
                >
                    <Plus className="w-4 h-4" />
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="mx-auto border-separate border-spacing-1 text-xs">
                    <thead>
                        <tr>
                            <th className="text-[10px] uppercase tracking-wider text-slate-400 p-1 text-left">
                                {tx.axes}
                            </th>
                            {IMPACT_LABELS.map((label, idx) => (
                                <th key={label} className="text-[10px] font-semibold text-slate-400 p-1 w-20">
                                    {idx + 1}. {label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {[3, 2, 1].map((p) => (
                            <tr key={p}>
                                <th className="text-[10px] font-semibold text-slate-400 p-1 text-left">
                                    {p}. {PROBABILITY_LABELS[p - 1]}
                                </th>
                                {[1, 2, 3, 4, 5].map((i) => {
                                    const value = p * i;
                                    const over = value > appetite;
                                    const isSelected = selected?.p === p && selected?.i === i;
                                    return (
                                        <td key={i}>
                                            <button
                                                type="button"
                                                onClick={() => setSelected(isSelected ? null : { p, i })}
                                                className={cn(
                                                    "w-20 h-12 rounded-lg font-bold text-base transition-all hover:scale-105",
                                                    over ? "bg-red-500/80 text-red-950" : "bg-emerald-500/80 text-emerald-950",
                                                    isSelected ? "ring-4 ring-white/40" : ""
                                                )}
                                            >
                                                {value}
                                            </button>
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AnimatePresence mode="wait">
                {selected && selectedValue !== null && (
                    <motion.div
                        key={`${selected.p}-${selected.i}-${appetite}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="max-w-xl mx-auto bg-slate-900/60 border border-slate-700 rounded-lg p-4 text-sm text-slate-300"
                    >
                        <p className="font-semibold text-white mb-1">
                            {pick(language, { es: "Probabilidad", gl: "Probabilidade" })} {selected.p} × impacto {selected.i} = {pick(language, { es: "riesgo", gl: "risco" })} {selectedValue}
                        </p>
                        {exceeds ? (
                            <p>
                                {pick(language, {
                                    es: `Supera el apetito al riesgo (${appetite}). Hay que decidir la respuesta: lo habitual es mitigarlo con medidas de control hasta situarlo por debajo del umbral, aunque también cabe evitarlo, transferirlo o aceptarlo.`,
                                    gl: `Supera o apetito de risco (${appetite}). Hai que decidir a resposta: o habitual é mitigalo con medidas de control ata situalo por debaixo do limiar, aínda que tamén cabe evitalo, transferilo ou aceptalo.`,
                                })}
                            </p>
                        ) : (
                            <p>
                                {pick(language, {
                                    es: `No supera el apetito al riesgo (${appetite}). Puede aceptarse o reducirse con controles adicionales; el riesgo residual se documenta y se revisa periódicamente.`,
                                    gl: `Non supera o apetito de risco (${appetite}). Pode aceptarse ou reducirse con controis adicionais; o risco residual documéntase e revísase periodicamente.`,
                                })}
                            </p>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <p className="text-center text-xs text-slate-500 italic max-w-xl mx-auto">
                {tx.example}
            </p>
        </div>
    );
}
