export function HeroSection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
          Mis 10 Proyectos
          <span className="block text-blue-300">JavaScript</span>
        </h1>
        <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto text-pretty">
          Una colección curada de proyectos que demuestran mis habilidades en desarrollo web moderno
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#destacados"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Ver Destacados
          </a>
          <a
            href="#proyectos"
            className="border border-blue-300 text-blue-100 hover:bg-blue-800 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Todos los Proyectos
          </a>
        </div>
      </div>
    </section>
  )
}
