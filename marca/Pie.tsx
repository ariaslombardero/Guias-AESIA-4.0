import type { Language } from "@/lib/i18n/types";

const REPOSITORIO = "https://github.com/ariaslombardero/Guias-AESIA-4.0";

const TEXTOS: Record<Language, { proyecto: string; aviso: string; codigo: string; licencia: string }> = {
    es: {
        proyecto: "Proyecto personal de",
        aviso: "Recurso educativo. No es una aplicación oficial de la AESIA: la información oficial está en los documentos que publica la agencia.",
        codigo: "Código abierto en GitHub",
        licencia: "Licencia MIT",
    },
    gl: {
        proyecto: "Proxecto persoal de",
        aviso: "Recurso educativo. Non é unha aplicación oficial da AESIA: a información oficial está nos documentos que publica a axencia.",
        codigo: "Código aberto en GitHub",
        licencia: "Licenza MIT",
    },
    ca: {
        proyecto: "Projecte personal de",
        aviso: "Recurs educatiu. No és una aplicació oficial de l'AESIA: la informació oficial és als documents que publica l'agència.",
        codigo: "Codi obert a GitHub",
        licencia: "Llicència MIT",
    },
    eu: {
        proyecto: "Proiektu pertsonala:",
        aviso: "Hezkuntza-baliabidea. Ez da AESIAren aplikazio ofiziala: informazio ofiziala agentziak argitaratzen dituen dokumentuetan dago.",
        codigo: "Kode irekia GitHuben",
        licencia: "MIT lizentzia",
    },
};

/** Pie de página: de quién es la aplicación, dónde está su código y el aviso de que no es oficial. */
export function Pie({ language }: { language: Language }) {
    const t = TEXTOS[language];
    const enlace = "font-semibold text-slate-200 hover:text-white hover:underline";
    return (
        <div className="pb-16 md:pb-0 space-y-2 text-sm text-slate-400 leading-relaxed">
            <p>
                {t.proyecto}{" "}
                <a href="https://ariaslombardero.es/" target="_blank" rel="noopener noreferrer" className={enlace}>
                    Jose Antonio Arias Lombardero
                </a>
            </p>
            <p className="mx-auto max-w-2xl text-balance">{t.aviso}</p>
            <p>
                <a href={REPOSITORIO} target="_blank" rel="noopener noreferrer" className={enlace}>
                    {t.codigo}
                </a>{" "}
                · {t.licencia}
            </p>
        </div>
    );
}
