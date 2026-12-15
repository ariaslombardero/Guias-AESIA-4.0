"use client";

import { motion } from "framer-motion";
import { Database, Filter, Layers, ClipboardList, Share2, Trash2 } from "lucide-react";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

// Fases del modelo orientativo de gobierno del dato de la Guía 07 (v2.0, apartado 4)
const steps_ES = [
    {
        id: "requirements",
        icon: ClipboardList,
        title: "Requisitos de información",
        desc: "Identificar qué información necesita el sistema para cumplir su finalidad."
    },
    {
        id: "collection",
        icon: Database,
        title: "Recopilación",
        desc: "Obtener datos representativos y suficientes de las fuentes adecuadas."
    },
    {
        id: "prep",
        icon: Filter,
        title: "Preparación",
        desc: "Calidad, transformación, agregación, muestreo, características, enriquecimiento, etiquetado y análisis de sesgos."
    },
    {
        id: "disposal",
        icon: Share2,
        title: "Disposición",
        desc: "Proporcionar los datos ya preparados para su uso en el sistema de IA."
    },
    {
        id: "deletion",
        icon: Trash2,
        title: "Eliminación",
        desc: "Retirar los datos mediante su eliminación o su transferencia con garantías adecuadas."
    }
];

const steps_GL = [
    {
        id: "requirements",
        icon: ClipboardList,
        title: "Requisitos de información",
        desc: "Identificar que información necesita o sistema para cumprir a súa finalidade."
    },
    {
        id: "collection",
        icon: Database,
        title: "Recompilación",
        desc: "Obter datos representativos e suficientes das fontes adecuadas."
    },
    {
        id: "prep",
        icon: Filter,
        title: "Preparación",
        desc: "Calidade, transformación, agregación, mostraxe, características, enriquecemento, etiquetaxe e análise de nesgos."
    },
    {
        id: "disposal",
        icon: Share2,
        title: "Disposición",
        desc: "Proporcionar os datos xa preparados para o seu uso no sistema de IA."
    },
    {
        id: "deletion",
        icon: Trash2,
        title: "Eliminación",
        desc: "Retirar os datos mediante a súa eliminación ou a súa transferencia con garantías adecuadas."
    }
];

const TEXT = {
    "es": {
        "note": "Modelo orientativo de la Guía 07: la representatividad y suficiencia de los datos condicionan la precisión del sistema."
    },
    "gl": {
        "note": "Modelo orientativo da Guía 07: a representatividade e a suficiencia dos datos condicionan a precisión do sistema."
    }
};

export function DataGovernance() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const steps = pick(language, { es: steps_ES, gl: steps_GL });
    return (
        <div className="w-full py-10 relative">
            <div className="absolute left-[39px] top-10 bottom-10 w-0.5 bg-slate-700 md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-12">
                {steps.map((step, index) => {
                    const isEven = index % 2 === 0;
                    return (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className={`flex items-center ${isEven ? 'md:flex-row-reverse' : ''} group`}
                        >
                            {/* Card Content */}
                            <div className="flex-1 md:w-1/2">
                                <div className={`p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-indigo-500/50 transition-colors ${isEven ? 'md:mr-12 ml-20 md:ml-0' : 'md:ml-12 ml-20'}`}>
                                    <h3 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
                                        <step.icon className="w-5 h-5 text-indigo-400" />
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Timeline Node */}
                            <div className="absolute left-[30px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-slate-900 border-2 border-indigo-500 z-10 shadow-[0_0_10px_rgba(99,102,241,0.5)] group-hover:scale-125 transition-transform" />

                            {/* Spacer for other side */}
                            <div className="hidden md:block flex-1 md:w-1/2" />
                        </motion.div>
                    );
                })}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-12 text-center p-4 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-200 text-sm italic"
            >
                <Layers className="w-4 h-4 inline-block mr-2" />
                {tx.note}
            </motion.div>
        </div>
    );
}
