import { ProjectGrid } from "@/components/organisms/ProjectGrid"

export function ProjectsTemplate({ featuredProjects, otherProjects }) {
  return (
    <main className="min-h-screen bg-background">
      <section id="destacados">
        <ProjectGrid projects={featuredProjects} variant="featured" title="Proyectos Destacados" />
      </section>

      <section id="proyectos" className="bg-slate-50 dark:bg-slate-900">
        <ProjectGrid projects={otherProjects} variant="default" title="Todos los Proyectos" />
      </section>
    </main>
  )
}
