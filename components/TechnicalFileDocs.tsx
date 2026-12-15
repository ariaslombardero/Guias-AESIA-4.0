"use client";

import { useState } from "react";
import { Folder, FileText, CheckSquare, Layers, Database } from "lucide-react";
import { motion } from "framer-motion";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

// Estructura de la documentación técnica según el anexo IV (Guía 15 v2.0, apartado 5)
const folders_ES = [
    {
        id: "general",
        title: "Descripción general (IV.1)",
        icon: FileText,
        items: ["Finalidad prevista, proveedor y versión", "Interacción con hardware y software", "Formas de introducción en el mercado", "Instrucciones de uso"]
    },
    {
        id: "design",
        title: "Elementos y desarrollo (IV.2)",
        icon: Layers,
        items: ["Métodos y herramientas de terceros", "Especificaciones de diseño y arquitectura", "Fichas de datos", "Supervisión humana, validación y ciberseguridad"]
    },
    {
        id: "risk",
        title: "Funcionamiento y riesgos (IV.3 a IV.5)",
        icon: CheckSquare,
        items: ["Capacidades, limitaciones y precisión", "Resultados no deseados y fuentes de riesgo", "Idoneidad de los parámetros de rendimiento", "Sistema de gestión de riesgos (art. 9)"]
    },
    {
        id: "lifecycle",
        title: "Ciclo de vida y conformidad (IV.6 a IV.9)",
        icon: Database,
        items: ["Cambios realizados", "Normas armonizadas aplicadas", "Copia de la declaración UE de conformidad", "Sistema de vigilancia poscomercialización (art. 72)"]
    }
];

const folders_GL = [
    {
        id: "general",
        title: "Descrición xeral (IV.1)",
        icon: FileText,
        items: ["Finalidade prevista, provedor e versión", "Interacción con hardware e software", "Formas de introdución no mercado", "Instrucións de uso"]
    },
    {
        id: "design",
        title: "Elementos e desenvolvemento (IV.2)",
        icon: Layers,
        items: ["Métodos e ferramentas de terceiros", "Especificacións de deseño e arquitectura", "Fichas de datos", "Supervisión humana, validación e ciberseguridade"]
    },
    {
        id: "risk",
        title: "Funcionamento e riscos (IV.3 a IV.5)",
        icon: CheckSquare,
        items: ["Capacidades, limitacións e precisión", "Resultados non desexados e fontes de risco", "Idoneidade dos parámetros de rendemento", "Sistema de xestión de riscos (art. 9)"]
    },
    {
        id: "lifecycle",
        title: "Ciclo de vida e conformidade (IV.6 a IV.9)",
        icon: Database,
        items: ["Cambios realizados", "Normas harmonizadas aplicadas", "Copia da declaración UE de conformidade", "Sistema de vixilancia poscomercialización (art. 72)"]
    }
];

const TEXT = {
    "es": {
        "heading": "Documentación técnica (anexo IV)",
        "open": "Haz clic para ver el contenido",
        "sme": "Pymes, empresas emergentes y pequeñas empresas de mediana capitalización pueden facilitar estos elementos de manera simplificada, con el formulario de la Comisión (art. 11.1)."
    },
    "gl": {
        "heading": "Documentación técnica (anexo IV)",
        "open": "Fai clic para ver o contido",
        "sme": "As pemes, as empresas emerxentes e as pequenas empresas de mediana capitalización poden facilitar estes elementos de maneira simplificada, co formulario da Comisión (art. 11.1)."
    }
};

export function TechnicalFileDocs() {
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const folders = pick(language, { es: folders_ES, gl: folders_GL });
    const [openFolder, setOpenFolder] = useState<string | null>(null);

    return (
        <div className="w-full py-10 grid md:grid-cols-2 gap-6">
            <h3 className="text-xl font-bold text-white col-span-full mb-4 flex items-center gap-2">
                <Folder className="w-6 h-6 text-indigo-400" />
                {tx.heading}
            </h3>

            {folders.map((folder) => {
                const isOpen = openFolder === folder.id;

                return (
                    <motion.div
                        key={folder.id}
                        layout
                        onClick={() => setOpenFolder(isOpen ? null : folder.id)}
                        className={`p-4 rounded-xl border cursor-pointer overflow-hidden transition-all ${isOpen ? "bg-slate-800 border-indigo-500 shadow-lg col-span-full md:col-span-1 row-span-2" : "bg-slate-900 border-slate-700 hover:border-slate-500"
                            }`}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <folder.icon className={`w-5 h-5 ${isOpen ? "text-indigo-400" : "text-slate-500"}`} />
                            <h4 className={`font-bold ${isOpen ? "text-white" : "text-slate-300"}`}>{folder.title}</h4>
                        </div>

                        {isOpen && (
                            <motion.ul
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="mt-4 space-y-2 pl-8 list-disc text-sm text-slate-300 marker:text-indigo-500"
                            >
                                {folder.items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </motion.ul>
                        )}

                        {!isOpen && <p className="text-xs text-slate-500 mt-1 pl-8">{tx.open}</p>}
                    </motion.div>
                );
            })}

            <p className="col-span-full text-xs text-slate-400">
                {tx.sme}
            </p>
        </div>
    );
}
