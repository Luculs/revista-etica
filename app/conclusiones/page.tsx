import Image from "next/image";

export default function Conclusiones() {
  return (
    <section className="space-y-8">
      <h1 className="text-4xl font-bold text-blue-400 text-center">Conclusiones</h1>

      <div className="bg-slate-900/60 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-6">
        <p className="text-slate-300 leading-relaxed">
          El desarrollo de la inteligencia artificial exige una reflexión profunda sobre
          el papel del ingeniero informático en la sociedad. Según el Código Ético del
          Ingeniero Informático, la profesión debe orientarse hacia el bienestar común,
          priorizando la transparencia, la equidad y la responsabilidad social.
        </p>

        <p className="text-slate-300 leading-relaxed">
          Cada línea de código tiene un impacto real en la vida de las personas. El
          ingeniero ético debe garantizar que sus desarrollos respeten los derechos
          humanos, fomenten la inclusión digital y promuevan la confianza en la
          tecnología.
        </p>

        <p className="text-slate-300 leading-relaxed">
          Los resultados muestran que la privacidad de los datos es el dilema ético más
          relevante para los futuros ingenieros, reflejando una conciencia creciente sobre
          los riesgos del mal uso de la información personal.
        </p>

        <blockquote className="border-l-4 border-blue-500/50 pl-4 italic text-slate-200">
          “La ética no es un complemento del desarrollo tecnológico, sino su núcleo.”
        </blockquote>

        <p className="text-slate-300 leading-relaxed">
          La ingeniería ética busca garantizar que la inteligencia artificial sirva al
          bienestar social, respete la dignidad humana y promueva un futuro digital justo,
          responsable y verdaderamente humano.
        </p>

        {/* Imagen ilustrativa */}
        <div className="mt-8 flex justify-center">
          <Image
            src="/imagenes/conclusiones.png"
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
