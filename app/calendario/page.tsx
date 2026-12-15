import CalendarioGame from "@/components/CalendarioGame";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { T } from "@/components/T";

export const metadata = {
    title: "Reto calendario RIA | Guías AESIA 4.0",
};

export default function CalendarioPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pb-20 pt-24 relative overflow-hidden transition-colors">
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-100/50 via-slate-50 to-slate-50 dark:from-amber-900/10 dark:via-slate-950 dark:to-slate-950 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex items-start justify-start mb-8">
                    <Link
                        href="/#gamificacion"
                        className="inline-flex items-center text-sm font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-1" />
                        <T es="Volver al inicio" gl="Volver ao inicio" />
                    </Link>
                </div>

                <CalendarioGame />
            </div>
        </div>
    );
}
