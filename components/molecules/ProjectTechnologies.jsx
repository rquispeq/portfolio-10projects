import { TechBadge } from "@/components/atoms/TechBadge"

export function ProjectTechnologies({ technologies, variant = "default" }) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech, index) => (
        <TechBadge key={index} tech={tech} variant={variant} />
      ))}
    </div>
  )
}
