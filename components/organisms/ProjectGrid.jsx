import { ProjectCard } from "./ProjectCard"

export function ProjectGrid({ projects, variant = "default", title }) {
  const gridClasses =
    variant === "featured"
      ? "grid grid-cols-1 md:grid-cols-2 gap-8"
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {title && <h2 className="text-3xl font-bold text-center mb-12 text-slate-900 dark:text-white">{title}</h2>}
        <div className={gridClasses}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} variant={variant} />
          ))}
        </div>
      </div>
    </section>
  )
}
