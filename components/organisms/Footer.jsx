import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">¿Interesado en colaborar?</h3>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Estos proyectos representan mi pasión por el desarrollo web. Si te gustaría trabajar juntos o tienes alguna
            pregunta, no dudes en contactarme.
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <a
              href="mailto:tu@email.com"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="h-5 w-5" />
              Email
            </a>
            <a
              href="https://github.com/tu-usuario"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <Github className="h-5 w-5" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/tu-perfil"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <Linkedin className="h-5 w-5" />
              LinkedIn
            </a>
          </div>
          <div className="border-t border-slate-700 pt-8">
            <p className="text-slate-400">© 2024 - Desarrollado con React y Next.js</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
