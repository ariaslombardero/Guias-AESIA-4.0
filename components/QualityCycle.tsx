"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, Cog, ShieldAlert, Users } from "lucide-react";
import { cn } from "@/lib/utils";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

const phases_ES = [
    {
        id: "estrategia",
        title: "1. Estrategia y conformidad",
        icon: ClipboardList,
        color: "text-blue-400",
        description: "Art. 17.1, letras a) y e): estrategia de cumplimiento y especificaciones técnicas.",
        details: "Estrategia para el cumplimiento normativo, incluidos los procedimientos de evaluación de la conformidad y de gestión de las modificaciones (apartado 4.1 de la guía), y las especificaciones técnicas y normas que se aplicarán, con los medios para cubrir los requisitos cuando no haya normas armonizadas o no se apliquen en su totalidad (apartado 4.5)."
    },
    {
        id: "ciclo",
        title: "2. Diseño, desarrollo y pruebas",
        icon: Cog,
        color: "text-amber-400",
        description: "Art. 17.1, letras b), c) y d): técnicas y procedimientos del ciclo de desarrollo.",
        details: "Técnicas, procedimientos y actuaciones sistemáticas para el diseño y su verificación, para el desarrollo y el aseguramiento de su calidad, y procedimientos de examen, prueba y validación antes, durante y después del desarrollo, con su frecuencia (apartados 4.2 a 4.4). La guía propone, como ejemplo, organizarlos en torno a la ciberseguridad, la precisión y la solidez."
    },
    {
        id: "riesgos",
        title: "3. Datos, riesgos y vigilancia",
        icon: ShieldAlert,
        color: "text-emerald-400",
        description: "Art. 17.1, letras f) a i): datos, riesgos, vigilancia poscomercialización e incidentes graves.",
        details: "Sistemas y procedimientos de gestión de datos, el sistema de gestión de riesgos del artículo 9, el sistema de vigilancia poscomercialización del artículo 72 y los procedimientos de notificación de incidentes graves del artículo 73 (apartados 4.6 a 4.9)."
    },
    {
        id: "organizacion",
        title: "4. Organización",
        icon: Users,
        color: "text-purple-400",
        description: "Art. 17.1, letras j) a m): comunicación, documentación, recursos y rendición de cuentas.",
        details: "Gestión de la comunicación con autoridades, organismos notificados, otros operadores y clientes; registro de toda la documentación pertinente; gestión de los recursos, incluida la seguridad del suministro, y un marco de rendición de cuentas con las responsabilidades del personal directivo y de otra índole (apartados 4.10 a 4.13)."
    }
];

const phases_GL = [
    {
        id: "estrategia",
        title: "1. Estratexia e conformidade",
        icon: ClipboardList,
        color: "text-blue-400",
        description: "Art. 17.1, letras a) e e): estratexia de cumprimento e especificacións técnicas.",
        details: "Estratexia para o cumprimento normativo, incluídos os procedementos de avaliación da conformidade e de xestión das modificacións (apartado 4.1 da guía), e as especificacións técnicas e normas que se aplicarán, cos medios para cubrir os requisitos cando non haxa normas harmonizadas ou non se apliquen na súa totalidade (apartado 4.5)."
    },
    {
        id: "ciclo",
        title: "2. Deseño, desenvolvemento e probas",
        icon: Cog,
        color: "text-amber-400",
        description: "Art. 17.1, letras b), c) e d): técnicas e procedementos do ciclo de desenvolvemento.",
        details: "Técnicas, procedementos e actuacións sistemáticas para o deseño e a súa verificación, para o desenvolvemento e o aseguramento da súa calidade, e procedementos de exame, proba e validación antes, durante e despois do desenvolvemento, coa súa frecuencia (apartados 4.2 a 4.4). A guía propón, como exemplo, organizalos arredor da ciberseguridade, a precisión e a solidez."
    },
    {
        id: "riesgos",
        title: "3. Datos, riscos e vixilancia",
        icon: ShieldAlert,
        color: "text-emerald-400",
        description: "Art. 17.1, letras f) a i): datos, riscos, vixilancia poscomercialización e incidentes graves.",
        details: "Sistemas e procedementos de xestión de datos, o sistema de xestión de riscos do artigo 9, o sistema de vixilancia poscomercialización do artigo 72 e os procedementos de notificación de incidentes graves do artigo 73 (apartados 4.6 a 4.9)."
    },
    {
        id: "organizacion",
        title: "4. Organización",
        icon: Users,
        color: "text-purple-400",
        description: "Art. 17.1, letras j) a m): comunicación, documentación, recursos e rendición de contas.",
        details: "Xestión da comunicación con autoridades, organismos notificados, outros operadores e clientes; rexistro de toda a documentación pertinente; xestión dos recursos, incluída a seguridade da subministración, e un marco de rendición de contas coas responsabilidades do persoal directivo e doutra índole (apartados 4.10 a 4.13)."
    }
];

const TEXT = {
    "es": {
        "note": "El artículo 17 exige que el SGC recoja, al menos, estos aspectos en políticas, procedimientos e instrucciones escritas, de forma proporcional al tamaño del proveedor. Haz clic para ver detalles."
    },
    "gl": {
        "note": "O artigo 17 esixe que o SXC recolla, polo menos, estes aspectos en políticas, procedementos e instrucións escritas, de forma proporcional ao tamaño do provedor. Fai clic para ver detalles."
    }
};

export function QualityCycle() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const phases = pick(language, { es: phases_ES, gl: phases_GL });
    const [activePhase, setActivePhase] = useState<string | null>(null);

    return (
        <div className="w-full py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                                {phases.map((phase, index) => {
                    const isActive = activePhase === phase.id;
                    return (
                        <motion.div
                            key={phase.id}
                            onClick={() => setActivePhase(isActive ? null : phase.id)}
                            className={cn(
                                "relative p-6 rounded-2xl border cursor-pointer overflow-hidden group transition-all duration-300",
                                isActive
                                    ? "bg-slate-800 border-indigo-500 shadow-lg"
                                    : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
                            )}
                        >
                            <div className="flex items-start space-x-4">
                                <div className={cn("p-3 rounded-lg bg-slate-950 border border-slate-800", isActive ? "border-indigo-500/50" : "")}>
                                    <phase.icon className={cn("w-6 h-6", phase.color)} />
                                </div>
                                <div className="flex-1">
                                    <h3 className={cn("font-bold text-lg mb-1", isActive ? "text-white" : "text-slate-200")}>
                                        {phase.title}
                                    </h3>
                                    <p className="text-sm text-slate-400 leading-snug">
                                        {phase.description}
                                    </p>
                                </div>
                            </div>

                            <AnimatePresence>
                                {isActive && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                        animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                    >
                                        <div className="pt-4 border-t border-slate-700/50 text-sm text-indigo-100 bg-indigo-900/10 -mx-6 -mb-6 p-6">
                                            {phase.details}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Decorative background element */}
                            {!isActive && (
                                <div className={cn("absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-5 filter blur-xl", phase.color.replace('text-', 'bg-'))} />
                            )}
                        </motion.div>
                    );
                })}
            </div>
            <p className="text-center text-xs text-slate-500 italic mt-6">
                {tx.note}
            </p>
        </div>
    );
}
