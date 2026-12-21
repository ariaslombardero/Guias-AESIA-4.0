"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Logo } from "@/marca/Logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useEffect, useState } from "react";

export function Navbar() {
    // Compact when scrolled past 60px
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={cn(
                "fixed left-0 right-0 z-50 transition-all duration-300",
                scrolled ? "top-0 shadow-md" : "top-4 px-4 md:px-8"
            )}
        >
            <div className={cn(
                "flex items-center justify-between w-full transition-all duration-300",
                scrolled
                    ? "h-12 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-700/60 px-4 md:px-8"
                    : "h-14 md:h-16 gap-2"
            )}>

                {/* ── LEFT: Logo ── */}
                <div className="flex shrink-0 items-center">
                    <Logo scrolled={scrolled} />
                </div>

                {/* ── CENTER: Desktop nav pill (md+) ── */}
                <div className="hidden md:flex flex-1 justify-center items-center overflow-hidden">
                </div>

                {/* ── RIGHT: Theme · Language (mobile) ── */}
                {/*
                    Order rationale (left → right):
                    1. ThemeToggle  — least-used utility, leftmost
                    2. LanguageSwitcher — content preference, middle
                */}
                <div className="flex shrink-0 items-center gap-1.5">
                    {/* Theme toggle — always visible */}
                    <div className="pointer-events-auto">
                        <ThemeToggle />
                    </div>

                    {/* Language — hidden while only one language is enabled */}
                    <div className="pointer-events-auto">
                        <LanguageSwitcher />
                    </div>
                </div>

            </div>
        </motion.header>
    );
}

