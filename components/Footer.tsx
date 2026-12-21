"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Pie } from "@/marca/Pie";

export function Footer() {
    const { language } = useLanguage();

    return (
        <footer className="py-8 bg-slate-950 border-t border-slate-900 mt-auto">
            <div className="container mx-auto px-4 text-center">
                <Pie language={language} />
            </div>
        </footer>
    );
}
