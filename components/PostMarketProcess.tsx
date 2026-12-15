"use client";

import { motion } from "framer-motion";
import { Search, BarChart2, ShieldCheck, RefreshCw } from "lucide-react";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

const cycle_ES = [
    {
        id: 1,
        title: "Recopilación",
        icon: Search,
        desc: "Datos sobre el rendimiento y la seguridad del sistema, también los que facilitan los responsables del despliegue.",
        color: "bg-blue-500"
    },
    {
        id: 2,
        title: "Evaluación",
        icon: BarChart2,
        desc: "Análisis de indicadores y alertas y de las posibles causas de los problemas detectados.",
        color: "bg-purple-500"
    },
    {
        id: 3,
        title: "Corrección",
        icon: ShieldCheck,
        desc: "Implementación de soluciones para corregir los problemas.",
        color: "bg-emerald-500"
    },
    {
        id: 4,
        title: "Comunicación",
        icon: RefreshCw,
        desc: "Resultados y recomendaciones a las partes interesadas, documentados en el plan de vigilancia.",
        color: "bg-orange-500"
    }
];

const cycle_GL = [
    {
        id: 1,
        title: "Recompilación",
        icon: Search,
        desc: "Datos sobre o rendemento e a seguridade do sistema, tamén os que facilitan os responsables do despregamento.",
        color: "bg-blue-500"
    },
    {
        id: 2,
        title: "Avaliación",
        icon: BarChart2,
        desc: "Análise de indicadores e alertas e das posibles causas dos problemas detectados.",
        color: "bg-purple-500"
    },
    {
        id: 3,
        title: "Corrección",
        icon: ShieldCheck,
        desc: "Implantación de solucións para corrixir os problemas.",
        color: "bg-emerald-500"
    },
    {
        id: 4,
        title: "Comunicación",
        icon: RefreshCw,
        desc: "Resultados e recomendacións ás partes interesadas, documentados no plan de vixilancia.",
        color: "bg-orange-500"
    }
];

const TEXT = {
    "es": {
        "title1": "Vigilancia",
        "title2": "poscomercialización",
        "life": "Durante toda la vida útil"
    },
    "gl": {
        "title1": "Vixilancia",
        "title2": "poscomercialización",
        "life": "Durante toda a vida útil"
    }
};

export function PostMarketProcess() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const cycle = pick(language, { es: cycle_ES, gl: cycle_GL });
    return (
        <div className="w-full py-12 flex justify-center">
            {/* Móvil: lista en lugar del ciclo circular, que no cabe en pantallas estrechas */}
            <div className="sm:hidden w-full space-y-3">
                <div className="text-center mb-4">
                    <h4 className="font-bold text-white text-lg">{tx.title1} {tx.title2}</h4>
                    <span className="text-xs text-slate-400">{tx.life}</span>
                </div>
                {cycle.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 bg-slate-900 border border-slate-700 p-3 rounded-xl">
                        <div className={`p-2 rounded-full ${item.color} bg-opacity-20 shrink-0`}>
                            <item.icon className={`w-5 h-5 ${item.color.replace('bg-', 'text-')}`} />
                        </div>
                        <div>
                            <h5 className="font-bold text-white text-sm">{item.id}. {item.title}</h5>
                            <p className="text-xs text-slate-400 leading-snug">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="relative w-72 h-72 md:w-96 md:h-96 hidden sm:block">
                {/* Center Content */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <h4 className="font-bold text-white text-lg">{tx.title1}<br />{tx.title2}</h4>
                        <span className="text-xs text-slate-400">{tx.life}</span>
                    </div>
                </div>

                {/* Orbiting Items */}
                {cycle.map((item, index) => {
                    const angle = (index * 360) / cycle.length;
                    const radius = 140; // distance from center

                    return (
                        <motion.div
                            key={item.id}
                            className="absolute top-1/2 left-1/2 w-48 -ml-24 -mt-16" // Center the item container
                            style={{
                                transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`
                            }}
                        >
                            <div className="flex flex-col items-center text-center bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-lg hover:scale-105 transition-transform cursor-pointer">
                                <div className={`p-2 rounded-full mb-2 ${item.color} bg-opacity-20`}>
                                    <item.icon className={`w-5 h-5 ${item.color.replace('bg-', 'text-')}`} />
                                </div>
                                <h5 className="font-bold text-white text-xs mb-1">{item.title}</h5>
                                <p className="text-[10px] text-slate-400 leading-tight">{item.desc}</p>
                            </div>
                        </motion.div>
                    );
                })}

                {/* Connecting Circle - Decorative */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" className="text-indigo-500" />
                </svg>
            </div>
        </div>
    );
}
