"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ScanFace, Briefcase, Activity, AlertTriangle, ShieldCheck, Database, Eye, FileText, Landmark, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

const TEXT = {
    es: { impact: "Impacto potencial:", obligations: "Obligaciones clave", hint: "Selecciona una tarjeta para ver el análisis de riesgo y algunas obligaciones del proveedor. Fuente: Guía 02 de la AESIA, v2.0." },
    gl: { impact: "Impacto potencial:", obligations: "Obrigas clave", hint: "Selecciona unha tarxeta para ver a análise de risco e algunhas obrigas do provedor. Fonte: Guía 02 da AESIA, v2.0." },
};

// Los cinco casos de uso de la Guía 02 de la AESIA, v2.0 (17/07/2026), apartado 2.
const CASES_ES = [
    {
        id: "biometric",
        title: "Identificación biométrica en el trabajo",
        icon: ScanFace,
        color: "text-indigo-400",
        bgColor: "bg-indigo-500/10",
        borderColor: "border-indigo-500/30",
        description: "Control de asistencia de los empleados mediante identificación biométrica remota, sin su participación activa.",
        riskLevel: "Alto riesgo · Anexo III, 1.a",
        impact: "Afecta a la privacidad y a los derechos fundamentales. Si solo verificara uno a uno la identidad para el acceso (verificación biométrica), no sería de alto riesgo.",
        obligations: [
            { icon: Database, text: "Datos y gobernanza de datos (art. 10)" },
            { icon: Eye, text: "Supervisión humana (art. 14)" },
            { icon: FileText, text: "Registros automáticos (art. 12)" }
        ]
    },
    {
        id: "employment",
        title: "Gestión de personal (promoción)",
        icon: Briefcase,
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
        borderColor: "border-emerald-500/30",
        description: "Evalúa el rendimiento de los trabajadores y recomienda ascensos.",
        riskLevel: "Alto riesgo · Anexo III, 4.b",
        impact: "Influye en las condiciones laborales, la promoción y la retribución. Riesgo de sesgo en los datos históricos.",
        obligations: [
            { icon: Database, text: "Evitar sesgos en los datos (art. 10)" },
            { icon: Eye, text: "Supervisión humana (art. 14)" },
            { icon: ShieldCheck, text: "Transparencia e instrucciones de uso (art. 13)" }
        ]
    },
    {
        id: "social",
        title: "Riesgo de exclusión social",
        icon: Landmark,
        color: "text-amber-400",
        bgColor: "bg-amber-500/10",
        borderColor: "border-amber-500/30",
        description: "Usado por administraciones públicas para evaluar la admisibilidad a prestaciones esenciales de asistencia pública.",
        riskLevel: "Alto riesgo · Anexo III, 5.a",
        impact: "Puede conceder, reducir o retirar ayudas a poblaciones vulnerables.",
        obligations: [
            { icon: AlertTriangle, text: "Gestión de riesgos (art. 9)" },
            { icon: Eye, text: "Supervisión humana (art. 14)" },
            { icon: ShieldCheck, text: "Evaluación de impacto en derechos fundamentales del responsable del despliegue público" }
        ]
    },
    {
        id: "health",
        title: "Bomba de insulina inteligente",
        icon: Activity,
        color: "text-rose-400",
        bgColor: "bg-rose-500/10",
        borderColor: "border-rose-500/30",
        description: "Analiza la glucosa y administra insulina de forma automática.",
        riskLevel: "Alto riesgo · Anexo I (productos sanitarios)",
        impact: "Un fallo técnico es crítico para la salud del paciente.",
        obligations: [
            { icon: ShieldCheck, text: "Precisión, solidez y ciberseguridad (art. 15)" },
            { icon: AlertTriangle, text: "Gestión de riesgos (art. 9)" },
            { icon: FileText, text: "Registros automáticos (art. 12)" }
        ]
    },
    {
        id: "justice",
        title: "Detección de denuncias falsas",
        icon: Scale,
        color: "text-sky-400",
        bgColor: "bg-sky-500/10",
        borderColor: "border-sky-500/30",
        description: "Ayuda a las autoridades garantes del cumplimiento del Derecho a evaluar la fiabilidad de las pruebas.",
        riskLevel: "Alto riesgo · Anexo III, 6.c",
        impact: "Puede influir en la investigación o el enjuiciamiento de delitos.",
        obligations: [
            { icon: Database, text: "Calidad y representatividad de los datos (art. 10)" },
            { icon: ShieldCheck, text: "Transparencia e instrucciones de uso (art. 13)" },
            { icon: Eye, text: "Supervisión humana (art. 14)" }
        ]
    }
];

const CASES_GL = [
    {
        id: "biometric",
        title: "Identificación biométrica no traballo",
        icon: ScanFace,
        color: "text-indigo-400",
        bgColor: "bg-indigo-500/10",
        borderColor: "border-indigo-500/30",
        description: "Control de asistencia dos empregados mediante identificación biométrica remota, sen a súa participación activa.",
        riskLevel: "Alto risco · Anexo III, 1.a",
        impact: "Afecta á privacidade e aos dereitos fundamentais. Se só verificase un a un a identidade para o acceso (verificación biométrica), non sería de alto risco.",
        obligations: [
            { icon: Database, text: "Datos e gobernanza de datos (art. 10)" },
            { icon: Eye, text: "Supervisión humana (art. 14)" },
            { icon: FileText, text: "Rexistros automáticos (art. 12)" }
        ]
    },
    {
        id: "employment",
        title: "Xestión de persoal (promoción)",
        icon: Briefcase,
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
        borderColor: "border-emerald-500/30",
        description: "Avalía o rendemento dos traballadores e recomenda ascensos.",
        riskLevel: "Alto risco · Anexo III, 4.b",
        impact: "Inflúe nas condicións laborais, na promoción e na retribución. Risco de nesgo nos datos históricos.",
        obligations: [
            { icon: Database, text: "Evitar nesgos nos datos (art. 10)" },
            { icon: Eye, text: "Supervisión humana (art. 14)" },
            { icon: ShieldCheck, text: "Transparencia e instrucións de uso (art. 13)" }
        ]
    },
    {
        id: "social",
        title: "Risco de exclusión social",
        icon: Landmark,
        color: "text-amber-400",
        bgColor: "bg-amber-500/10",
        borderColor: "border-amber-500/30",
        description: "Usado por administracións públicas para avaliar a admisibilidade a prestacións esenciais de asistencia pública.",
        riskLevel: "Alto risco · Anexo III, 5.a",
        impact: "Pode conceder, reducir ou retirar axudas a poboacións vulnerables.",
        obligations: [
            { icon: AlertTriangle, text: "Xestión de riscos (art. 9)" },
            { icon: Eye, text: "Supervisión humana (art. 14)" },
            { icon: ShieldCheck, text: "Avaliación de impacto en dereitos fundamentais do responsable do despregamento público" }
        ]
    },
    {
        id: "health",
        title: "Bomba de insulina intelixente",
        icon: Activity,
        color: "text-rose-400",
        bgColor: "bg-rose-500/10",
        borderColor: "border-rose-500/30",
        description: "Analiza a glicosa e administra insulina de forma automática.",
        riskLevel: "Alto risco · Anexo I (produtos sanitarios)",
        impact: "Un fallo técnico é crítico para a saúde do paciente.",
        obligations: [
            { icon: ShieldCheck, text: "Precisión, solidez e ciberseguridade (art. 15)" },
            { icon: AlertTriangle, text: "Xestión de riscos (art. 9)" },
            { icon: FileText, text: "Rexistros automáticos (art. 12)" }
        ]
    },
    {
        id: "justice",
        title: "Detección de denuncias falsas",
        icon: Scale,
        color: "text-sky-400",
        bgColor: "bg-sky-500/10",
        borderColor: "border-sky-500/30",
        description: "Axuda as autoridades garantes do cumprimento do Dereito a avaliar a fiabilidade das probas.",
        riskLevel: "Alto risco · Anexo III, 6.c",
        impact: "Pode influír na investigación ou no axuizamento de delitos.",
        obligations: [
            { icon: Database, text: "Calidade e representatividade dos datos (art. 10)" },
            { icon: ShieldCheck, text: "Transparencia e instrucións de uso (art. 13)" },
            { icon: Eye, text: "Supervisión humana (art. 14)" }
        ]
    }
];

export function HighRiskExplorer() {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const { language } = useLanguage();
    const tx = pick(language, TEXT);
    const cases = pick(language, { es: CASES_ES, gl: CASES_GL });

    return (
        <div className="w-full space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cases.map((example) => {
                    const isSelected = selectedId === example.id;
                    return (
                        <motion.div
                            key={example.id}
                            layoutId={`card-${example.id}`}
                            onClick={() => setSelectedId(isSelected ? null : example.id)}
                            className={`
                                relative p-6 rounded-xl border cursor-pointer transition-all duration-300
                                ${isSelected ? "bg-slate-800 border-indigo-500 shadow-lg shadow-indigo-500/20" : "bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60"}
                            `}
                        >
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className={`p-4 rounded-full ${example.bgColor} ${example.borderColor} border`}>
                                    <example.icon className={`w-8 h-8 ${example.color}`} />
                                </div>
                                <h3 className="font-bold text-white text-lg">{example.title}</h3>
                                <p className="text-sm text-slate-400">{example.description}</p>
                            </div>

                            {isSelected && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="mt-6 pt-6 border-t border-slate-700/50 space-y-4"
                                >
                                    <div className="flex items-center justify-center">
                                        <Badge variant="outline" className="bg-red-500/10 text-red-400 border-red-500/20 uppercase tracking-widest text-[10px] font-bold py-1">
                                            {example.riskLevel}
                                        </Badge>
                                    </div>

                                    <div className="text-sm text-slate-300 bg-slate-950/30 p-3 rounded-lg border border-slate-800">
                                        <span className="text-yellow-400 font-bold block mb-1">{tx.impact}</span>
                                        {example.impact}
                                    </div>

                                    <div>
                                        <span className="text-indigo-300 text-xs font-bold uppercase tracking-wider block mb-3">{tx.obligations}</span>
                                        <div className="space-y-2">
                                            {example.obligations.map((obs, i) => (
                                                <div key={i} className="flex items-center text-xs text-slate-300">
                                                    <obs.icon className="w-3 h-3 mr-2 text-indigo-400" />
                                                    {obs.text}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            <p className="text-center text-xs text-slate-500 italic mt-4">
                {tx.hint}
            </p>
        </div>
    );
}
