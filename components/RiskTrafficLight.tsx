"use client";

import { motion } from "framer-motion";
import { AlertTriangle, ShieldAlert, Eye, CheckCircle, CircleSlash } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

const TEXT = {
    es: {
        heading: "Niveles de riesgo del Reglamento de IA",
        source: "Fuente: Guía 01 de la AESIA, v2.0, apartado 2.3",
        levels: [
            ["A) Sistemas prohibidos", "Riesgo inaceptable (art. 5): manipulación subliminal, explotación de vulnerabilidades, puntuación social, identificación biométrica remota en tiempo real con fines policiales (salvo casos tasados)…"],
            ["B) Sistemas de alto riesgo", "B1) Componentes de seguridad de productos del Anexo I (juguetes, ascensores, equipos radioeléctricos, productos sanitarios…). B2) Finalidades del Anexo III (biometría, empleo, educación, servicios esenciales…)."],
            ["C) Sistemas con obligaciones de transparencia", "Art. 50: informar de que se interactúa con una IA y marcar el contenido sintético (chatbots, ultrafalsificaciones)."],
            ["D) Resto de sistemas de IA", "Solo obligaciones básicas, como la alfabetización en IA (videojuegos, filtros de spam)."],
            ["E) Sistemas no considerados de IA", "Algoritmos clásicos basados en reglas o heurísticas: el Reglamento no les aplica."],
        ],
    },
    gl: {
        heading: "Niveis de risco do Regulamento de IA",
        source: "Fonte: Guía 01 da AESIA, v2.0, apartado 2.3",
        levels: [
            ["A) Sistemas prohibidos", "Risco inaceptable (art. 5): manipulación subliminal, explotación de vulnerabilidades, puntuación social, identificación biométrica remota en tempo real con fins policiais (salvo casos taxados)…"],
            ["B) Sistemas de alto risco", "B1) Compoñentes de seguridade de produtos do anexo I (xoguetes, ascensores, equipos radioeléctricos, produtos sanitarios…). B2) Finalidades do anexo III (biometría, emprego, educación, servizos esenciais…)."],
            ["C) Sistemas con obrigas de transparencia", "Art. 50: informar de que se interactúa cunha IA e marcar o contido sintético (chatbots, ultrafalsificacións)."],
            ["D) Resto de sistemas de IA", "Só obrigas básicas, como a alfabetización en IA (videoxogos, filtros de spam)."],
            ["E) Sistemas non considerados de IA", "Algoritmos clásicos baseados en regras ou heurísticas: o Regulamento non se lles aplica."],
        ],
    },
};

// Niveles según la Guía 01 v2.0 (17/07/2026), apartado 2.3.
export function RiskTrafficLight() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const levels = [
        {
            color: "bg-red-500",
            icon: <AlertTriangle className="w-5 h-5 text-white" />,
            title: tx.levels[0][0],
            desc: tx.levels[0][1],
            borderColor: "border-red-600"
        },
        {
            color: "bg-orange-500",
            icon: <ShieldAlert className="w-5 h-5 text-white" />,
            title: tx.levels[1][0],
            desc: tx.levels[1][1],
            borderColor: "border-orange-600"
        },
        {
            color: "bg-yellow-400",
            icon: <Eye className="w-5 h-5 text-yellow-900" />,
            title: tx.levels[2][0],
            desc: tx.levels[2][1],
            borderColor: "border-yellow-500"
        },
        {
            color: "bg-emerald-500",
            icon: <CheckCircle className="w-5 h-5 text-white" />,
            title: tx.levels[3][0],
            desc: tx.levels[3][1],
            borderColor: "border-emerald-600"
        },
        {
            color: "bg-slate-400",
            icon: <CircleSlash className="w-5 h-5 text-white" />,
            title: tx.levels[4][0],
            desc: tx.levels[4][1],
            borderColor: "border-slate-500"
        }
    ];

    return (
        <div className="my-8 max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-1 text-center">{tx.heading}</h3>
            <p className="text-xs text-slate-500 mb-4 text-center">{tx.source}</p>
            <div className="flex flex-col space-y-3">
                {levels.map((level, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex items-center p-4 rounded-lg border-l-4 ${level.borderColor} bg-slate-50 hover:bg-slate-100 transition-colors`}
                    >
                        <div className={`p-2 rounded-full ${level.color} shadow-sm mr-4 shrink-0`}>
                            {level.icon}
                        </div>
                        <div>
                            <span className="block font-bold text-slate-700">{level.title}</span>
                            <span className="text-sm text-slate-500">{level.desc}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
