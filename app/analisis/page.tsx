import Image from "next/image";

export default function Analisis() {
  return (
    <section className="space-y-8">
      <h1 className="text-4xl font-bold text-blue-400 text-center">Análisis</h1>

      <div className="bg-slate-900/60 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-6">
        <p className="text-slate-300 leading-relaxed">
          En el marco del curso de Ética Profesional, 17 estudiantes de Ingeniería de la
          Institución Universitaria de Envigado reflexionaron sobre los dilemas éticos
          que plantea la inteligencia artificial. El estudio reveló una generación
          consciente de que su rol no se limita al desarrollo técnico, sino también a
          la protección de los valores humanos en la era digital.
        </p>

        <p className="text-slate-300 leading-relaxed">
          Los participantes coinciden en que la frontera ética entre la mejora de
          servicios y la vigilancia se define por el consentimiento, la transparencia
          y el control del usuario. También reconocen que la IA puede ser tanto una
          herramienta de equidad social como un factor de desigualdad si no se regula
          adecuadamente.
        </p>

        <p className="text-slate-300 leading-relaxed">
          Entre los principales dilemas se destacan el uso indebido de datos personales,
          la falta de transparencia en los algoritmos y la necesidad de responsabilidad
          profesional. El ingeniero ético no solo debe crear código funcional, sino
          sistemas justos, explicables y seguros.
        </p>

        <blockquote className="border-l-4 border-blue-500/50 pl-4 italic text-slate-200">
          “La inteligencia artificial debe ser una herramienta de apoyo, no un
          reemplazo del criterio humano.”
        </blockquote>

        <p className="text-slate-300 leading-relaxed">
          Este análisis evidencia una sólida conciencia ética entre los futuros ingenieros
          informáticos: construir un futuro digital responsable exige no solo innovación,
          sino también sabiduría, justicia y humanidad.
        </p>

        {/* Imagen ilustrativa */}
        <div className="mt-8 flex justify-center">
          <Image
            src="/imagenes/analisis.png"
            alt="Análisis ético de la Inteligencia Artificial"
            width={800}
            height={500}
            className="rounded-xl shadow-lg border border-slate-700 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
