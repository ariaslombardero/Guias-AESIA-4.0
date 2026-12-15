"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, X, FileText } from "lucide-react";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

// Ejemplo ilustrativo de la Guía 08 (v2.0): instrucciones de uso de un sistema de alto riesgo (art. 13).
// Caso de uso tomado de la propia guía: concesión de ayudas económicas a familias sin recursos.
const TEXT = {
    "es": {
        "heading": "Ejemplo: instrucciones de uso de un sistema de alto riesgo",
        "app": "Gestión de ayudas económicas",
        "open": "Ver instrucciones de uso",
        "pending": "Solicitud en tramitación",
        "output": "Resultado de salida del sistema de IA",
        "proposal": "Propuesta: la solicitud cumple los criterios de la ayuda.",
        "explanation": "Explicación",
        "factors": "Principales factores que han influido en esta propuesta y nivel de precisión esperado del sistema.",
        "oversight": "La propuesta se somete a supervisión humana antes de la decisión final.",
        "close": "Cerrar",
        "instructions": "Instrucciones de uso",
        "basis": "Conforme al artículo 13 del Reglamento de IA (Guía 08)",
        "i1": "Identidad y datos de contacto del proveedor (art. 13.3.a).",
        "i2": "Finalidad prevista, nivel de precisión, solidez y ciberseguridad, y sus limitaciones (art. 13.3.b).",
        "i3": "Medidas de supervisión humana y cómo interpretar los resultados de salida (art. 13.3.d).",
        "i4": "Recursos necesarios, vida útil prevista y mantenimiento (art. 13.3.e).",
        "ok": "Entendido",
        "hint": "Haz clic en el icono «i» para ver parte de la información que deben recoger las instrucciones de uso que el proveedor entrega al responsable del despliegue."
    },
    "gl": {
        "heading": "Exemplo: instrucións de uso dun sistema de alto risco",
        "app": "Xestión de axudas económicas",
        "open": "Ver as instrucións de uso",
        "pending": "Solicitude en tramitación",
        "output": "Resultado de saída do sistema de IA",
        "proposal": "Proposta: a solicitude cumpre os criterios da axuda.",
        "explanation": "Explicación",
        "factors": "Principais factores que influíron nesta proposta e nivel de precisión esperado do sistema.",
        "oversight": "A proposta sométese a supervisión humana antes da decisión final.",
        "close": "Pechar",
        "instructions": "Instrucións de uso",
        "basis": "Conforme ao artigo 13 do Regulamento de IA (Guía 08)",
        "i1": "Identidade e datos de contacto do provedor (art. 13.3.a).",
        "i2": "Finalidade prevista, nivel de precisión, solidez e ciberseguridade, e as súas limitacións (art. 13.3.b).",
        "i3": "Medidas de supervisión humana e como interpretar os resultados de saída (art. 13.3.d).",
        "i4": "Recursos necesarios, vida útil prevista e mantemento (art. 13.3.e).",
        "ok": "Entendido",
        "hint": "Fai clic na icona «i» para ver parte da información que deben recoller as instrucións de uso que o provedor lle entrega ao responsable do despregamento."
    }
};

export function TransparencyInfo() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-full py-10 relative">
            <h3 className="text-xl font-bold text-white mb-6 text-center">{tx.heading}</h3>

            <div className="relative max-w-sm mx-auto bg-slate-100 rounded-3xl shadow-xl overflow-hidden border-8 border-slate-900 aspect-[9/16]">

                {/* Header */}
                <div className="bg-indigo-600 p-4 text-white flex items-center justify-between">
                    <span className="font-bold text-sm">{tx.app}</span>
                    <button onClick={() => setIsOpen(!isOpen)} className="p-1 hover:bg-white/20 rounded-full transition-colors" aria-label={tx.open}>
                        <Info className="w-5 h-5" />
                    </button>
                </div>

                {/* Panel del responsable del despliegue */}
                <div className="p-4 space-y-4 h-full bg-slate-50">
                    <div className="bg-white p-3 rounded-2xl shadow-sm text-sm text-slate-600">
                        <p className="text-xs text-slate-400 mb-1">{tx.pending}</p>
                        <p className="font-semibold text-slate-800">{tx.output}</p>
                        <p className="mt-1">{tx.proposal}</p>
                    </div>

                    <div className="bg-white p-3 rounded-2xl shadow-sm text-sm text-slate-600">
                        <p className="font-semibold text-slate-800">{tx.explanation}</p>
                        <p className="mt-1">{tx.factors}</p>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl text-sm text-emerald-800">
                        {tx.oversight}
                    </div>
                </div>

                {/* Instrucciones de uso */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm p-6 flex flex-col justify-center items-center text-center z-20"
                        >
                            <div className="bg-white w-full rounded-xl p-6 shadow-2xl relative">
                                <button onClick={() => setIsOpen(false)} className="absolute top-2 right-2 p-1 hover:bg-slate-100 rounded-full text-slate-400" aria-label={tx.close}>
                                    <X className="w-5 h-5" />
                                </button>

                                <div className="flex justify-center mb-4">
                                    <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
                                        <FileText className="w-8 h-8" />
                                    </div>
                                </div>

                                <h4 className="font-bold text-slate-900 mb-2">{tx.instructions}</h4>
                                <p className="text-xs text-slate-500 mb-4">{tx.basis}</p>

                                <ul className="text-left text-sm space-y-2 text-slate-700">
                                    <li className="flex items-start gap-2">
                                        <span className="text-indigo-500 font-bold">•</span>
                                        <span>{tx.i1}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-indigo-500 font-bold">•</span>
                                        <span>{tx.i2}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-indigo-500 font-bold">•</span>
                                        <span>{tx.i3}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-indigo-500 font-bold">•</span>
                                        <span>{tx.i4}</span>
                                    </li>
                                </ul>

                                <button onClick={() => setIsOpen(false)} className="mt-6 w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium text-sm transition-colors">
                                    {tx.ok}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <p className="text-center text-slate-400 text-sm mt-6 max-w-md mx-auto">
                {tx.hint}
            </p>
        </div>
    );
}
