export default function Preguntas() {
  const preguntas = [
    "¿Dónde cree que se debe trazar la línea ética entre el uso de datos por parte de la IA para mejorar servicios y el derecho fundamental a la privacidad y la no vigilancia?",
    "¿Ha sentido alguna vez que una tecnología o aplicación digital ha invadido su privacidad o su libertad de decisión? ¿Cómo lo vivió?",
    "¿Considera que la inteligencia artificial puede ayudar a crear una sociedad más justa o podría aumentar las desigualdades? ¿Por qué?",
    "¿Cuál considera que es el mayor dilema ético que la IA presenta para su área de formación y qué principio ético fundamental utilizaría para enfrentarlo?",
    "¿Cómo debe el profesional utilizar las herramientas de IA para mejorar su trabajo, sin sacrificar la empatía, la autenticidad y el valor humano en la comunicación?",
  ];

  return (
    <section className="space-y-10">
      <h1 className="text-4xl font-bold text-blue-400 text-center">
        Preguntas Éticas sobre la IA
      </h1>

      <div className="bg-slate-900/60 backdrop-blur-lg p-10 rounded-2xl shadow-lg">
        <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
          Estas preguntas buscan promover la reflexión crítica sobre los dilemas éticos que surgen en el desarrollo y uso de la inteligencia artificial.
          No tienen una única respuesta, sino que invitan al análisis personal y profesional de cada estudiante.
        </p>

        <div className="grid gap-6 md:grid-cols-1">
          {preguntas.map((texto, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-slate-800 bg-gradient-to-r from-slate-950/60 to-slate-900/60 hover:from-blue-950/50 hover:to-slate-900/60 transition-all duration-300 shadow-md hover:shadow-blue-500/20"
            >
              <h3 className="text-lg md:text-xl text-slate-200 leading-relaxed">
                {index + 1}. {texto}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
