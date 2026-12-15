"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileCheck, Scale, ShieldCheck, ClipboardList, PenTool, Database, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

const steps_ES = [
    {
        id: "step1",
        title: "1. Clasificación",
        icon: Scale,
        description: "Determinar si el sistema de IA es de alto riesgo: producto o componente de seguridad de un producto del anexo I, sección A, o sistema del anexo III.",
        details: "El primer paso es tener clara la finalidad prevista y valorar si al producto le es aplicable alguna ley de armonización, para conocer sus requisitos mínimos y su procedimiento de evaluación de la conformidad desde las primeras fases de diseño."
    },
    {
        id: "step2",
        title: "2. Procedimiento",
        icon: FileCheck,
        description: "Elegir el procedimiento de evaluación: control interno (anexo VI) u organismo notificado (anexo VII).",
        details: "Anexo III, punto 1 (biometría): con normas armonizadas o especificaciones comunes, el proveedor elige entre control interno y organismo notificado; sin ellas, organismo notificado. Anexo III, puntos 2 a 8: control interno. Productos del anexo I, sección A: el procedimiento de su legislación sectorial, que integra los requisitos del Reglamento de IA y la evaluación del sistema de gestión de la calidad."
    },
    {
        id: "step3",
        title: "3. Documentación",
        icon: ClipboardList,
        description: "Elaborar la documentación técnica (anexo IV) y establecer el sistema de gestión de la calidad (artículo 17).",
        details: "Son el objeto de la evaluación: el proveedor los verifica en el control interno y el organismo notificado los examina en el procedimiento del anexo VII. Las pymes, empresas emergentes y pequeñas empresas de mediana capitalización pueden usar el formulario simplificado de documentación técnica que elaborará la Comisión."
    },
    {
        id: "step4",
        title: "4. Declaración UE",
        icon: PenTool,
        description: "Redactar la declaración UE de conformidad (artículo 47), por escrito o con firma electrónica.",
        details: "Contiene la información del anexo V y se mantiene a disposición de la autoridad nacional competente durante diez años después de la introducción del sistema en el mercado o su puesta en servicio."
    },
    {
        id: "step5",
        title: "5. Marcado CE",
        icon: ShieldCheck,
        description: "Colocar el marcado CE (artículo 48) de forma visible, legible e indeleble; si no es posible, en el embalaje o en los documentos adjuntos.",
        details: "Es un indicador clave, pero no una prueba, de conformidad. En los sistemas que se proporcionan digitalmente se usa un marcado CE digital, y cuando interviene un organismo notificado va seguido de su número de identificación."
    },
    {
        id: "step6",
        title: "6. Registro",
        icon: Database,
        description: "Registrar los sistemas de alto riesgo del anexo III en la base de datos de la UE (artículo 49).",
        details: "Según la guía introductoria, esta obligación complementa la documentación técnica. Los sistemas relativos a infraestructuras críticas se registrarán en un registro nacional."
    },
    {
        id: "step7",
        title: "7. Cambios",
        icon: RefreshCw,
        description: "Ante una modificación sustancial, someter el sistema a una nueva evaluación de la conformidad.",
        details: "Hay modificación sustancial si un cambio no previsto por el proveedor puede afectar al cumplimiento o si cambia la finalidad prevista. Los cambios predeterminados que figuren en la documentación técnica no lo son."
    }
];

const steps_GL = [
    {
        id: "step1",
        title: "1. Clasificación",
        icon: Scale,
        description: "Determinar se o sistema de IA é de alto risco: produto ou compoñente de seguridade dun produto do anexo I, sección A, ou sistema do anexo III.",
        details: "O primeiro paso é ter clara a finalidade prevista e valorar se ao produto lle é aplicable algunha lei de harmonización, para coñecer os seus requisitos mínimos e o seu procedemento de avaliación da conformidade desde as primeiras fases de deseño."
    },
    {
        id: "step2",
        title: "2. Procedemento",
        icon: FileCheck,
        description: "Elixir o procedemento de avaliación: control interno (anexo VI) ou organismo notificado (anexo VII).",
        details: "Anexo III, punto 1 (biometría): con normas harmonizadas ou especificacións comúns, o provedor elixe entre control interno e organismo notificado; sen elas, organismo notificado. Anexo III, puntos 2 a 8: control interno. Produtos do anexo I, sección A: o procedemento da súa lexislación sectorial, que integra os requisitos do Regulamento de IA e a avaliación do sistema de xestión da calidade."
    },
    {
        id: "step3",
        title: "3. Documentación",
        icon: ClipboardList,
        description: "Elaborar a documentación técnica (anexo IV) e establecer o sistema de xestión da calidade (artigo 17).",
        details: "Son o obxecto da avaliación: o provedor verifícaos no control interno e o organismo notificado examínaos no procedemento do anexo VII. As pemes, empresas emerxentes e pequenas empresas de mediana capitalización poden usar o formulario simplificado de documentación técnica que elaborará a Comisión."
    },
    {
        id: "step4",
        title: "4. Declaración UE",
        icon: PenTool,
        description: "Redactar a declaración UE de conformidade (artigo 47), por escrito ou con sinatura electrónica.",
        details: "Contén a información do anexo V e mantense á disposición da autoridade nacional competente durante dez anos despois da introdución do sistema no mercado ou da súa posta en servizo."
    },
    {
        id: "step5",
        title: "5. Marcado CE",
        icon: ShieldCheck,
        description: "Colocar o marcado CE (artigo 48) de forma visible, lexible e indeleble; se non é posible, na embalaxe ou nos documentos adxuntos.",
        details: "É un indicador clave, pero non unha proba, de conformidade. Nos sistemas que se proporcionan dixitalmente úsase un marcado CE dixital e, cando intervén un organismo notificado, vai seguido do seu número de identificación."
    },
    {
        id: "step6",
        title: "6. Rexistro",
        icon: Database,
        description: "Rexistrar os sistemas de alto risco do anexo III na base de datos da UE (artigo 49).",
        details: "Segundo a guía introdutoria, esta obriga complementa a documentación técnica. Os sistemas relativos a infraestruturas críticas rexistraranse nun rexistro nacional."
    },
    {
        id: "step7",
        title: "7. Cambios",
        icon: RefreshCw,
        description: "Ante unha modificación substancial, someter o sistema a unha nova avaliación da conformidade.",
        details: "Hai modificación substancial se un cambio non previsto polo provedor pode afectar ao cumprimento ou se cambia a finalidade prevista. Os cambios predeterminados que figuren na documentación técnica non o son."
    }
];

export function ConformityRoadmap() {
    const { language } = useLanguage();
    const steps = pick(language, { es: steps_ES, gl: steps_GL });
    const [activeStep, setActiveStep] = useState<number | null>(null);

    return (
        <div className="w-full relative py-10">
            {/* Connecting Line */}
            <div className="absolute left-[19px] md:left-1/2 top-10 bottom-10 w-0.5 bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-emerald-500/50 md:-translate-x-1/2" />

            <div className="space-y-12">
                {steps.map((step, index) => {
                    const isActive = activeStep === index;
                    const isEven = index % 2 === 0;

                    return (
                        <div
                            key={step.id}
                            className={cn(
                                "relative flex items-center md:justify-center group",
                                // On mobile, content is always right of the line. On desktop, alternates.
                            )}
                        >
                            {/* Dot on the line */}
                            <button
                                onClick={() => setActiveStep(isActive ? null : index)}
                                className={cn(
                                    "absolute left-0 md:left-1/2 w-10 h-10 rounded-full border-4 z-10 flex items-center justify-center transition-all duration-300 md:-translate-x-1/2",
                                    isActive
                                        ? "bg-slate-900 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)] scale-110"
                                        : "bg-slate-900 border-slate-700 group-hover:border-indigo-400"
                                )}
                            >
                                <step.icon className={cn(
                                    "w-4 h-4 transition-colors",
                                    isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-indigo-300"
                                )} />
                            </button>

                            {/* Content Card */}
                            <div className={cn(
                                "ml-16 md:ml-0 w-full md:w-[45%]",
                                // Desktop positioning: Even steps left, Odd steps right
                                isEven ? "md:mr-auto md:pr-12 md:text-right" : "md:ml-auto md:pl-12 md:text-left"
                            )}>
                                <motion.div
                                    layout
                                    onClick={() => setActiveStep(isActive ? null : index)}
                                    className={cn(
                                        "p-6 rounded-xl border backdrop-blur-sm cursor-pointer transition-all duration-300",
                                        isActive
                                            ? "bg-slate-800/80 border-indigo-500/50 shadow-xl"
                                            : "bg-slate-900/40 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700"
                                    )}
                                >
                                    <h3 className={cn(
                                        "text-lg font-bold mb-2 transition-colors",
                                        isActive ? "text-white" : "text-indigo-200"
                                    )}>
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-slate-400 leading-relaxed">
                                        {step.description}
                                    </p>

                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                                animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                                                exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className={cn(
                                                    "pt-4 border-t border-slate-700/50 text-sm",
                                                    isEven ? "md:text-right" : "md:text-left" // Keep text aligned with container on desktop
                                                )}>
                                                    <p className="text-indigo-100">{step.details}</p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
