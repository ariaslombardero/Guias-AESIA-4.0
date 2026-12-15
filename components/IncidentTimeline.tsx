"use client";

import { motion } from "framer-motion";
import { AlertCircle, Link2, Send, Globe, Search } from "lucide-react";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

// Circuito y plazos según la Guía 14 de la AESIA, v2.0 (17/07/2026), y el art. 73 del Reglamento.
const steps_ES = [
    {
        time: "Conocimiento",
        label: "Detección",
        desc: "El proveedor, o el responsable del despliegue, tiene conocimiento del incidente grave. Desde aquí cuentan los plazos máximos.",
        icon: AlertCircle,
        color: "bg-red-500"
    },
    {
        time: "Inmediato",
        label: "Vínculo causal",
        desc: "En cuanto se establece el vínculo causal con el sistema de IA, o su probabilidad razonable, se notifica sin demora a la AVM.",
        icon: Link2,
        color: "bg-orange-500"
    },
    {
        time: "Art. 26.5",
        label: "Responsable del despliegue",
        desc: "Si lo detecta él, informa primero al proveedor y después al importador o distribuidor y a la AVM.",
        icon: Send,
        color: "bg-amber-500"
    },
    {
        time: "AVM",
        label: "Punto de entrada único",
        desc: "La AVM lo comunica de inmediato al punto de entrada único (art. 23a de NIS2, operado por ENISA) y tiene 7 días para adoptar medidas.",
        icon: Globe,
        color: "bg-sky-600"
    },
    {
        time: "Art. 73.6",
        label: "Investigación",
        desc: "El proveedor investiga sin demora, evalúa el riesgo y adopta medidas correctoras, sin alterar el sistema antes de informar a las autoridades.",
        icon: Search,
        color: "bg-indigo-500"
    }
];

const steps_GL = [
    {
        time: "Coñecemento",
        label: "Detección",
        desc: "O provedor, ou o responsable do despregamento, ten coñecemento do incidente grave. Desde aquí contan os prazos máximos.",
        icon: AlertCircle,
        color: "bg-red-500"
    },
    {
        time: "Inmediato",
        label: "Vínculo causal",
        desc: "En canto se establece o vínculo causal co sistema de IA, ou a súa probabilidade razoable, notifícase sen demora á AVM.",
        icon: Link2,
        color: "bg-orange-500"
    },
    {
        time: "Art. 26.5",
        label: "Responsable do despregamento",
        desc: "Se o detecta el, informa primeiro o provedor e despois o importador ou distribuidor e a AVM.",
        icon: Send,
        color: "bg-amber-500"
    },
    {
        time: "AVM",
        label: "Punto de entrada único",
        desc: "A AVM comunícao de inmediato ao punto de entrada único (art. 23a da NIS2, operado pola ENISA) e ten 7 días para adoptar medidas.",
        icon: Globe,
        color: "bg-sky-600"
    },
    {
        time: "Art. 73.6",
        label: "Investigación",
        desc: "O provedor investiga sen demora, avalía o risco e adopta medidas correctoras, sen alterar o sistema antes de informar as autoridades.",
        icon: Search,
        color: "bg-indigo-500"
    }
];

const deadlines_ES = [
    { days: 2, label: "Infraestructuras críticas o infracción generalizada", article: "Art. 73.3", color: "bg-red-500" },
    { days: 10, label: "Fallecimiento de una persona", article: "Art. 73.4", color: "bg-orange-500" },
    { days: 15, label: "Resto de incidentes graves", article: "Art. 73.2", color: "bg-amber-400" },
];

const deadlines_GL = [
    { days: 2, label: "Infraestruturas críticas ou infracción xeneralizada", article: "Art. 73.3", color: "bg-red-500" },
    { days: 10, label: "Falecemento dunha persoa", article: "Art. 73.4", color: "bg-orange-500" },
    { days: 15, label: "Resto de incidentes graves", article: "Art. 73.2", color: "bg-amber-400" },
];

const TEXT = {
    "es": {
        "heading": "Circuito de notificación de un incidente grave",
        "source": "Fuente: Guía 14 de la AESIA, v2.0, y art. 73 del Reglamento de IA",
        "deadline": "Plazo máximo desde que se tiene conocimiento del incidente",
        "days": "días",
        "partial": "Si hace falta para cumplir el plazo, se puede enviar primero una notificación incompleta y después la completa (art. 73.5)."
    },
    "gl": {
        "heading": "Circuíto de notificación dun incidente grave",
        "source": "Fonte: Guía 14 da AESIA, v2.0, e art. 73 do Regulamento de IA",
        "deadline": "Prazo máximo desde que se ten coñecemento do incidente",
        "days": "días",
        "partial": "Se fai falta para cumprir o prazo, pódese enviar primeiro unha notificación incompleta e despois a completa (art. 73.5)."
    }
};

export function IncidentTimeline() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const steps = pick(language, { es: steps_ES, gl: steps_GL });
    const deadlines = pick(language, { es: deadlines_ES, gl: deadlines_GL });
    return (
        <div className="my-8 w-full p-6 bg-white rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-800 mb-1 text-center">{tx.heading}</h3>
            <p className="text-xs text-slate-500 mb-6 text-center">{tx.source}</p>

            <ol className="relative max-w-2xl mx-auto space-y-4 before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {steps.map((step, index) => (
                    <motion.li
                        key={step.label}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative flex gap-4"
                    >
                        <div className={`relative z-10 w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${step.color} shadow`}>
                            <step.icon className="text-white w-6 h-6" />
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2">
                                <h4 className="font-bold text-slate-800 text-sm">{step.label}</h4>
                                <span className="text-[11px] font-mono font-bold text-slate-500">{step.time}</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed mt-1">{step.desc}</p>
                        </div>
                    </motion.li>
                ))}
            </ol>

            <h4 className="mt-8 mb-3 text-sm font-bold text-slate-700 text-center">
                {tx.deadline}
            </h4>
            <div className="space-y-3 max-w-2xl mx-auto">
                {deadlines.map((d) => (
                    <div key={d.days}>
                        <div className="flex justify-between text-xs text-slate-600 mb-1">
                            <span>{d.label} <span className="text-slate-400">({d.article})</span></span>
                            <span className="font-bold text-slate-800">{d.days} {tx.days}</span>
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                                className={`h-full ${d.color}`}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${(d.days / 15) * 100}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            />
                        </div>
                    </div>
                ))}
            </div>
            <p className="mt-4 text-xs text-slate-500 text-center">
                {tx.partial}
            </p>
        </div>
    );
}
