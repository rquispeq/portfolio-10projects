import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { ProjectImage } from "@/components/atoms/ProjectImage"
import { ProjectHeader } from "@/components/molecules/ProjectHeader"
import { ProjectTechnologies } from "@/components/molecules/ProjectTechnologies"
import { ProjectActions } from "@/components/molecules/ProjectActions"

export function ProjectCard({ project, variant = "default" }) {
  const cardClasses =
    variant === "featured"
      ? "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-blue-200 dark:border-blue-800"
      : "hover:shadow-lg transition-shadow duration-300"

  return (
    <Card className={cardClasses}>
      <div className="relative">
        <ProjectImage src={project.image} alt={project.name} className="h-48 w-full rounded-t-lg" />
      </div>
      <CardHeader className="pb-3">
        <ProjectHeader icon={project.icon} title={project.name} />
        <CardDescription className="text-slate-600 dark:text-slate-300">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ProjectTechnologies technologies={project.technologies} variant={variant} />
        <ProjectActions demoUrl={project.demoUrl} githubUrl={project.githubUrl} variant={variant} />
      </CardContent>
    </Card>
  )
}
