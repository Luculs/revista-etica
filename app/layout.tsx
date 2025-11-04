import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Horizontes Digitales",
  description: "Horizontes Digitales – Uso y abuso de la IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
   return (
    <html lang="es">
      <body className="flex flex-col min-h-screen text-slate-100 font-sans bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-x-hidden">
        {/* Fondo decorativo */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl top-[-200px] left-[-200px]" />
          <div className="absolute w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl bottom-[-150px] right-[-150px]" />
        </div>

        {/* NAVBAR */}
        <nav className="sticky top-0 z-50 backdrop-blur-lg bg-slate-900/70 border-b border-slate-800 shadow-lg">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold tracking-wide text-blue-400 hover:text-blue-300 transition-colors">
              Horizontes Digitales
            </Link>
            <div className="flex space-x-6 text-sm md:text-base">
              <Link href="/autores" className="hover:text-blue-400 transition-colors">Autores</Link>
              <Link href="/analisis" className="hover:text-blue-400 transition-colors">Análisis</Link>
              <Link href="/preguntas" className="hover:text-blue-400 transition-colors">Preguntas</Link>
              <Link href="/conclusiones" className="hover:text-blue-400 transition-colors">Conclusiones</Link>
            </div>
          </div>
        </nav>

        {/* CONTENIDO */}
        <main className="flex-grow max-w-5xl mx-auto px-6 py-12 animate-fade-in w-full mb-0">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-slate-900/80 border-t border-slate-800 py-6 mt-auto">
          <div className="max-w-6xl mx-auto px-6 text-sm text-slate-400 flex flex-col md:flex-row justify-between items-center gap-2">
            <span>© {new Date().getFullYear()} Revista Ética Profesional</span>
            <span>Hecho con ❤️ por Horizontes Digitales</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
