import { Code2 } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code2 className="h-8 w-8 text-blue-600" />
          <span className="text-xl font-bold text-slate-900 dark:text-white">10 Proyectos JS</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#proyectos" className="text-slate-600 hover:text-blue-600 transition-colors">
            Proyectos
          </a>
          <a href="#destacados" className="text-slate-600 hover:text-blue-600 transition-colors">
            Destacados
          </a>
          <a href="#contacto" className="text-slate-600 hover:text-blue-600 transition-colors">
            Contacto
          </a>
        </nav>
      </div>
    </header>
  )
}
