"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserCheck, Users, Eye, AlertTriangle, PlayCircle, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

// Niveles de autonomía según la Guía 06 v2.0, apartado 4.2.5 «Gobernanza. Human in/on the loop».
const levels_ES = [
    {
        id: "command",
        title: "Human-in-command",
        subtitle: "Responsabilidad última",
        icon: Lock,
        color: "text-purple-400",
        description: "El nivel más global, que ha de tenerse siempre en cuenta: un ser humano es el responsable último y toma las decisiones críticas en el funcionamiento del sistema de IA.",
        details: "La guía lo vincula a la posición de responsabilidad última de las personas para garantizar decisiones finales y el logro de los objetivos deseados de manera segura y confiable."
    },
    {
        id: "loop",
        title: "Human-in-the-loop",
        subtitle: "Supervisión ex ante",
        icon: UserCheck,
        color: "text-blue-400",
        description: "Una persona interviene en cada acción del sistema, que queda parcialmente automatizada. Es el nivel que suele recomendarse en los casos de alto riesgo.",
        details: "Ejemplo de la guía (bomba de insulina): cuando el sistema propone la siguiente dosis, el médico responsable la valida o la ajusta según los parámetros en sangre del paciente antes de que este se la administre."
    },
    {
        id: "on-loop",
        title: "Human-on-the-loop",
        subtitle: "Supervisión ex post",
        icon: Eye,
        color: "text-emerald-400",
        description: "La acción está totalmente automatizada y la intervención humana se produce a posteriori, con la posibilidad de revertirla.",
        details: "La guía no lo considera especialmente recomendable en los casos de alto riesgo, por el riesgo de un impacto difícilmente reversible sobre los derechos fundamentales de las personas."
    }
];

const levels_GL = [
    {
        id: "command",
        title: "Human-in-command",
        subtitle: "Responsabilidade última",
        icon: Lock,
        color: "text-purple-400",
        description: "O nivel máis global, que ha de terse sempre en conta: un ser humano é o responsable último e toma as decisións críticas no funcionamento do sistema de IA.",
        details: "A guía vincúlao á posición de responsabilidade última das persoas para garantir decisións finais e o logro dos obxectivos desexados de maneira segura e fiable."
    },
    {
        id: "loop",
        title: "Human-in-the-loop",
        subtitle: "Supervisión ex ante",
        icon: UserCheck,
        color: "text-blue-400",
        description: "Unha persoa intervén en cada acción do sistema, que queda parcialmente automatizada. É o nivel que adoita recomendarse nos casos de alto risco.",
        details: "Exemplo da guía (bomba de insulina): cando o sistema propón a seguinte dose, o médico responsable valídaa ou axústaa segundo os parámetros en sangue do paciente antes de que este a administre."
    },
    {
        id: "on-loop",
        title: "Human-on-the-loop",
        subtitle: "Supervisión ex post",
        icon: Eye,
        color: "text-emerald-400",
        description: "A acción está totalmente automatizada e a intervención humana prodúcese a posteriori, coa posibilidade de revertela.",
        details: "A guía non o considera especialmente recomendable nos casos de alto risco, polo risco dun impacto dificilmente reversible sobre os dereitos fundamentais das persoas."
    }
];

const TEXT = {
    "es": {
        "says": "Según la guía:",
        "hint": "Selecciona un nivel de supervisión para ver qué dice la guía. Con independencia del nivel, el sistema puede disponer de un mecanismo de desactivación inmediata."
    },
    "gl": {
        "says": "Segundo a guía:",
        "hint": "Selecciona un nivel de supervisión para ver que di a guía. Con independencia do nivel, o sistema pode dispoñer dun mecanismo de desactivación inmediata."
    }
};

export function HumanOversightLevels() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const levels = pick(language, { es: levels_ES, gl: levels_GL });
    const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

    return (
        <div className="w-full py-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {levels.map((level) => {
                    const isSelected = selectedLevel === level.id;
                    return (
                        <motion.div
                            key={level.id}
                            onClick={() => setSelectedLevel(isSelected ? null : level.id)}
                            className={cn(
                                "relative p-6 rounded-xl border cursor-pointer group transition-all duration-300",
                                isSelected
                                    ? "bg-slate-800 border-indigo-500 shadow-lg shadow-indigo-500/20 md:col-span-3" // Expand on selection? Maybe too jumpy. Let's keep grid but expand content.
                                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                            )}
                            layout // Enable layout animation for smooth transitions
                        >
                            <div className="flex flex-col items-center text-center space-y-3">
                                <div className={cn("p-4 rounded-full bg-slate-950 border border-slate-800 group-hover:scale-110 transition-transform", isSelected ? "border-indigo-500/50" : "")}>
                                    <level.icon className={cn("w-8 h-8", level.color)} />
                                </div>
                                <h3 className={cn("font-bold text-lg", isSelected ? "text-white" : "text-slate-200")}>
                                    {level.title}
                                </h3>
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                                    {level.subtitle}
                                </span>
                            </div>

                            <AnimatePresence>
                                {isSelected && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="mt-6 pt-6 border-t border-slate-700/50"
                                    >
                                        <p className="text-sm text-slate-300 mb-4 font-medium">
                                            {level.description}
                                        </p>
                                        <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-800 text-xs text-slate-400 italic">
                                            <span className="text-indigo-400 font-bold not-italic block mb-1">{tx.says}</span>
                                            {level.details}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    );
                })}
            </div>
            <p className="text-center text-xs text-slate-500 italic mt-6">
                {tx.hint}
            </p>
        </div>
    );
}

