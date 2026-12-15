"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { pick } from "@/lib/i18n/pick";

/** Texto breve bilingüe para usar dentro de páginas de servidor. */
export function T({ es, gl }: { es: string; gl: string }) {
    const { language } = useLanguage();
    return <>{pick(language, { es, gl })}</>;
}
