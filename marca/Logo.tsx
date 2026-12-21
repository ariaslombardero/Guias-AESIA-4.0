import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const ALT = "Arias Lombardero · Aplicaciones";

/** Logotipo de la cabecera. Con poco espacio (móvil, cabecera reducida al bajar o páginas con su propia barra: glosario y misiones) se usa el monograma. */
export function Logo({ scrolled }: { scrolled: boolean }) {
    const conBarraPropia = /\/glossary$|\/play\//.test(usePathname());
    const reducido = scrolled || conBarraPropia;
    return (
        <Link href="/" aria-label={ALT} className="block transition-opacity duration-300 hover:opacity-80">
            {(["claro", "oscuro"] as const).map((fondo) => (
                <span key={fondo} className={fondo === "claro" ? "dark:hidden" : "hidden dark:inline"}>
                    <Image
                        src={`/brand/logo-${fondo}.svg`}
                        alt=""
                        width={780}
                        height={112}
                        priority
                        className={cn("h-[52px] w-auto", reducido ? "hidden" : "hidden md:block")}
                    />
                    <Image
                        src={`/brand/monograma-${fondo}.svg`}
                        alt=""
                        width={220}
                        height={112}
                        priority
                        className={cn("h-[35px] w-auto", !reducido && "md:hidden")}
                    />
                </span>
            ))}
        </Link>
    );
}
