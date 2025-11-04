import Image from "next/image";

export default function Autores() {
  const autores = [
    {
      nombre: "Juanita Solórzano Salazar",
      descripcion:
        "Estudiante de Ingeniería Informática en la Institución Universitaria de Envigado, profesora en Kodland e investigadora en proyectos de inteligencia artificial y realidad virtual aplicada a la gamificación de espacios de trabajo y la mejora de la experiencia BCI.",
      correo: "jsolorzano@correo.iue.edu.co",
      imagen: "/autores/juanita.png",
    },
    {
      nombre: "Isabela Santamaría Rendón",
      descripcion:
        "Estudiante de Ingeniería Informática en la Institución Universitaria de Envigado, apasionada por la tecnología y la innovación. Le gusta aprender, explorar nuevas ideas y crear soluciones que faciliten la vida de las personas. Sueña con seguir creciendo profesionalmente y aportar al desarrollo de la sociedad desde el mundo digital.",
      correo: "isantamaria@correo.iue.edu.co",
      imagen: "/autores/isabela.png",
    },
    {
      nombre: "Cristian Gaviria Moncada",
      descripcion:
        "Estudiante de Ingeniería Informática en la Institución Universitaria de Envigado, amante del aprendizaje, la competencia y el análisis.",
      correo: "cdgaviria@correo.iue.edu.co",
      imagen: "/autores/cristian.png",
    },
    {
      nombre: "Samuel Gómez Arroyave",
      descripcion:
        "Estudiante de Ingeniería Informática en la Institución Universitaria de Envigado, apasionado por la tecnología y la creación de soluciones digitales. Le gusta explorar el ciclo de vida completo del software, desde el desarrollo y el análisis de datos hasta el aseguramiento de la calidad (QA). Sueña con liderar proyectos tecnológicos de alto impacto y aportar al crecimiento de la industria digital.",
      correo: "sgomezar@correo.iue.edu.co",
      imagen: "/autores/samuel.png",
    },
    {
      nombre: "Mauricio Vélez García",
      descripcion:
        "Estudiante de Ingeniería Informática en la Institución Universitaria de Envigado. Tiene 20 años y está interesado en la reparación de equipos como computadores y consolas. Uno de sus sueños es aprender a programar.",
      correo: "mvelezga@correo.iue.edu.co",
      imagen: "/autores/mauricio.png",
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <h1 className="text-4xl font-bold text-blue-400 text-center mb-10">
        Autores
      </h1>

      <div className="space-y-10">
        {autores.map((autor, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center gap-6 bg-slate-900/60 p-6 rounded-2xl shadow hover:shadow-blue-500/20 transition-all"
          >
            {/* Imagen del autor */}
            <div className="flex-shrink-0">
              <Image
                src={autor.imagen}
                alt={`Foto de ${autor.nombre}`}
                width={140}
                height={140}
                className="rounded-xl object-cover w-[140px] h-[140px] border border-slate-700"
              />
            </div>

            {/* Información del autor */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-semibold text-blue-400">
                {autor.nombre}
              </h3>
              <p className="text-slate-300 mt-2 leading-relaxed">
                {autor.descripcion}
              </p>
              <p className="text-slate-400 mt-3 text-sm">
                📧 {autor.correo}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
