import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { METADATOS } from "@/marca";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = METADATOS;

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollToTop } from "@/components/ScrollToTop";

// Script inline para evitar flash (se ejecuta antes del primer render)
const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored || 'dark';
    document.documentElement.classList.add(theme);
    if (theme !== 'dark') document.documentElement.classList.remove('dark');
    else document.documentElement.classList.add('dark'); // Refuerzo para asegurar que 'dark' está presente
  } catch(e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${outfit.variable} antialiased min-h-screen`} suppressHydrationWarning>
        <ThemeProvider>
          <LanguageProvider>
            <div className="fixed inset-0 pointer-events-none -z-10 transition-opacity duration-500" />
            <Navbar />
            {children}
            <Footer />
            <ScrollToTop />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
