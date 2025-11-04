import Image from "next/image";

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      {/* Imagen + Título */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 text-center md:text-left">
        {/* Imagen */}
        <div className="flex-shrink-0">
          <Image
            src="/portada.jpg" // 📸 coloca aquí el nombre exacto del archivo
            alt="Portada de la Revista Ética Profesional"
            width={400}
            height={400}
            className="rounded-2xl shadow-lg mx-auto md:mx-0"
            priority
          />
        </div>

        {/* Texto principal */}
        <div className="space-y-6 flex-1">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
            USO Y ABUSO DE LA{" "}
            <span className="text-blue-400">INTELIGENCIA ARTIFICIAL</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl">
            Una descomposición de la ética — Revista Ética Profesional, edición
            especial de Horizontes Digitales
          </p>
          <blockquote className="italic border-l-4 border-blue-500/60 pl-4 max-w-xl text-slate-200 mx-auto md:mx-0">
            “El futuro no es la IA contra los humanos. Es la IA con los humanos.”
            — Satya Nadella
          </blockquote>

          {/* Botones */}
          <div className="flex justify-center md:justify-start gap-4 flex-wrap">
            <a
              href="/RevistaEticaProfesional.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg shadow transition-all"
            >
              Leer PDF completo
            </a>
            <a
              href="/autores"
              className="px-6 py-3 border border-slate-600 hover:border-blue-400 rounded-lg transition-all"
            >
              Ver autores
            </a>
          </div>
        </div>
      </div>

      {/* Editorial */}
      <div className="text-left max-w-3xl mx-auto leading-relaxed text-slate-300 space-y-4 animate-fade-in">
        <h2 className="text-2xl font-semibold text-blue-400">Editorial</h2>
        <p>
          La inteligencia artificial ha dejado de ser una proyección futurista
          para convertirse en una realidad que redefine los ámbitos académico,
          profesional y social. En este contexto, Horizontes Digitales surge
          como un espacio de análisis y reflexión crítica sobre los desafíos
          éticos que acompañan el desarrollo tecnológico contemporáneo.
        </p>
        <p>
          Esta edición busca promover una comprensión integral de la relación
          entre la innovación y la responsabilidad humana. Su propósito no es
          ofrecer respuestas definitivas, sino generar preguntas que orienten
          el pensamiento ético en la práctica profesional. Desde la mirada de
          docentes, estudiantes e investigadores, se abordan temas como la
          autonomía de los algoritmos, la privacidad de los datos y el papel
          del ingeniero en la construcción de un futuro digital más justo.
        </p>
        <p>
          La revista se desarrolla en el ámbito académico de la Institución
          Universitaria de Envigado, como un ejercicio formativo que articula
          el conocimiento técnico con la reflexión filosófica. Porque
          comprender la tecnología implica también comprender sus consecuencias,
          y formar profesionales éticamente conscientes es hoy una necesidad
          impostergable.
        </p>
      </div>
    </section>
  );
}
