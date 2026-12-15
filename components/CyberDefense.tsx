"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Bug, EyeOff, Lock, Unlock } from "lucide-react";
import { cn } from "@/lib/utils";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

const threats_ES = [
    {
        id: "poisoning",
        title: "Envenenamiento (Data Poisoning)",
        icon: Bug,
        color: "text-green-400",
        description: "El atacante introduce datos maliciosos o manipulados en el conjunto de entrenamiento para alterar el aprendizaje del modelo o insertar puertas traseras.",
        defense: "Control de versiones de las fuentes de datos, saneado de datos para detectar outliers (Z-score, Local Outlier Factor, Isolation Forest) y técnica STRIP para identificar posibles envenenamientos."
    },
    {
        id: "evasion",
        title: "Evasión (Adversarial Attack)",
        icon: EyeOff,
        color: "text-purple-400",
        description: "En la fase de inferencia, el atacante manipula la información de entrada (por ejemplo, una imagen) para que el modelo cometa un error.",
        defense: "Incluir en el entrenamiento ejemplos adversarios conocidos, controlar las entradas y detectar datos fuera de dominio (OoD)."
    },
    {
        id: "theft",
        title: "Extracción del modelo",
        icon: Unlock,
        color: "text-red-400",
        description: "El atacante envía consultas al modelo y registra sus respuestas para inferir una réplica total o parcial del mismo.",
        defense: "Límite de consultas por origen (IP, usuario, dispositivo), alarmas y bloqueo de orígenes, control de la información que devuelve el sistema (redondeos o ruido estadístico en la salida) y validación de todas las entradas."
    }
];

const threats_GL = [
    {
        id: "poisoning",
        title: "Envelenamento (data poisoning)",
        icon: Bug,
        color: "text-green-400",
        description: "O atacante introduce datos maliciosos ou manipulados no conxunto de adestramento para alterar a aprendizaxe do modelo ou inserir portas traseiras.",
        defense: "Control de versións das fontes de datos, saneamento de datos para detectar outliers (Z-score, Local Outlier Factor, Isolation Forest) e técnica STRIP para identificar posibles envelenamentos."
    },
    {
        id: "evasion",
        title: "Evasión (adversarial attack)",
        icon: EyeOff,
        color: "text-purple-400",
        description: "Na fase de inferencia, o atacante manipula a información de entrada (por exemplo, unha imaxe) para que o modelo cometa un erro.",
        defense: "Incluír no adestramento exemplos adversarios coñecidos, controlar as entradas e detectar datos fóra de dominio (OoD)."
    },
    {
        id: "theft",
        title: "Extracción do modelo",
        icon: Unlock,
        color: "text-red-400",
        description: "O atacante envía consultas ao modelo e rexistra as súas respostas para inferir unha réplica total ou parcial del.",
        defense: "Límite de consultas por orixe (IP, usuario, dispositivo), alarmas e bloqueo de orixes, control da información que devolve o sistema (redondeos ou ruído estatístico na saída) e validación de todas as entradas."
    }
];

const TEXT = {
    "es": {
        "heading": "Amenazas y defensas en IA",
        "threat": "La amenaza",
        "defense": "La defensa",
        "hint": "Haz clic para ver detalles de ataque y defensa..."
    },
    "gl": {
        "heading": "Ameazas e defensas en IA",
        "threat": "A ameaza",
        "defense": "A defensa",
        "hint": "Fai clic para ver detalles de ataque e defensa..."
    }
};

export function CyberDefense() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const threats = pick(language, { es: threats_ES, gl: threats_GL });
    const [activeThreat, setActiveThreat] = useState<string | null>(null);

    return (
        <div className="w-full py-10 grid gap-6">
            <h3 className="text-xl font-bold text-center text-white mb-4">{tx.heading}</h3>

            <div className="grid md:grid-cols-3 gap-4">
                {threats.map((threat) => {
                    const isActive = activeThreat === threat.id;

                    return (
                        <motion.div
                            key={threat.id}
                            layout
                            onClick={() => setActiveThreat(isActive ? null : threat.id)}
                            className={cn(
                                "relative p-6 rounded-xl border cursor-pointer overflow-hidden group transition-all",
                                isActive
                                    ? "bg-slate-800 border-indigo-500 col-span-1 md:col-span-3"
                                    : "bg-slate-900/40 border-slate-700 hover:border-slate-500 hover:bg-slate-800/60"
                            )}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className={cn("p-3 rounded-lg bg-slate-950 border border-slate-800", isActive ? "border-indigo-500/50" : "")}>
                                    <threat.icon className={cn("w-6 h-6", threat.color)} />
                                </div>
                                <h4 className={cn("font-bold text-lg", isActive ? "text-white" : "text-slate-200")}>
                                    {threat.title}
                                </h4>
                            </div>

                            <AnimatePresence mode="wait">
                                {isActive && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="space-y-4 border-t border-slate-700 pt-4"
                                    >
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/20">
                                                <h5 className="text-red-400 font-bold mb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                                                    <Bug className="w-4 h-4" /> {tx.threat}
                                                </h5>
                                                <p className="text-slate-300 text-sm leading-relaxed">
                                                    {threat.description}
                                                </p>
                                            </div>

                                            <div className="bg-emerald-500/10 p-4 rounded-lg border border-emerald-500/20">
                                                <h5 className="text-emerald-400 font-bold mb-2 text-sm uppercase tracking-wide flex items-center gap-2">
                                                    <ShieldCheck className="w-4 h-4" /> {tx.defense}
                                                </h5>
                                                <p className="text-slate-300 text-sm leading-relaxed">
                                                    {threat.defense}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {!isActive && (
                                <p className="text-slate-500 text-xs mt-2 line-clamp-2">
                                    {tx.hint}
                                </p>
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
