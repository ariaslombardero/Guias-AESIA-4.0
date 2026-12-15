"use client";

import { motion } from "framer-motion";
import { Clock, Database, Users, ArrowRight } from "lucide-react";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

// Ejemplo basado en la Guía 12 v2.0 (apartado 4.3) y el artículo 12.3: contenido mínimo del registro
// de un sistema de identificación biométrica remota (anexo III, punto 1, letra a).
const steps_ES = [
    {
        id: "LOG-01",
        title: "Período de uso",
        text: "Fecha y hora de inicio y de finalización de cada uso",
        icon: Clock,
        tone: "bg-blue-500/10 text-blue-400",
    },
    {
        id: "LOG-02",
        title: "Cotejo",
        text: "Base de datos de referencia y datos de entrada con correspondencia",
        icon: Database,
        tone: "bg-purple-500/10 text-purple-400",
    },
    {
        id: "LOG-03",
        title: "Verificación humana",
        text: "Identificación de las personas que verifican el resultado por separado (art. 14.5)",
        icon: Users,
        tone: "bg-emerald-500/10 text-emerald-400",
    },
];

const steps_GL = [
    {
        id: "LOG-01",
        title: "Período de uso",
        text: "Data e hora de inicio e de finalización de cada uso",
        icon: Clock,
        tone: "bg-blue-500/10 text-blue-400",
    },
    {
        id: "LOG-02",
        title: "Cotexo",
        text: "Base de datos de referencia e datos de entrada con correspondencia",
        icon: Database,
        tone: "bg-purple-500/10 text-purple-400",
    },
    {
        id: "LOG-03",
        title: "Verificación humana",
        text: "Identificación das persoas que verifican o resultado por separado (art. 14.5)",
        icon: Users,
        tone: "bg-emerald-500/10 text-emerald-400",
    },
];

const TEXT = {
    "es": {
        "heading": "Cadena de trazabilidad (logs)",
        "note": "Contenido mínimo del registro de un sistema de identificación biométrica remota (anexo III, punto 1, letra a), según el artículo 12.3. Se conservan al menos seis meses y conviene protegerlos frente a accesos no autorizados, modificaciones, pérdidas o destrucción."
    },
    "gl": {
        "heading": "Cadea de trazabilidade (logs)",
        "note": "Contido mínimo do rexistro dun sistema de identificación biométrica remota (anexo III, punto 1, letra a), segundo o artigo 12.3. Consérvanse polo menos seis meses e convén protexelos fronte a accesos non autorizados, modificacións, perdas ou destrución."
    }
};

export function LogChain() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const steps = pick(language, { es: steps_ES, gl: steps_GL });
    return (
        <div className="w-full py-10 flex flex-col items-center space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">{tx.heading}</h3>

            <div className="flex flex-col md:flex-row gap-4 w-full justify-center items-center">
                {steps.map((step, index) => (
                    <div key={step.id} className="flex flex-col md:flex-row items-center gap-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 * (index + 1) }}
                            className="flex flex-col bg-slate-800 p-4 rounded-xl border border-slate-700 w-64 shadow-lg hover:border-indigo-500 transition-colors"
                        >
                            <div className="flex justify-between items-center mb-2 border-b border-slate-700 pb-2">
                                <span className="text-xs text-slate-400 font-mono">ID: {step.id}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded ${step.tone}`}>
                                    <step.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-white">{step.title}</h4>
                                    <p className="text-xs text-slate-400">{step.text}</p>
                                </div>
                            </div>
                        </motion.div>
                        {index < steps.length - 1 && (
                            <ArrowRight className="text-slate-600 w-6 h-6 hidden md:block" />
                        )}
                    </div>
                ))}
            </div>

            <p className="text-xs text-slate-500 text-center max-w-md">
                {tx.note}
            </p>
        </div>
    );
}
