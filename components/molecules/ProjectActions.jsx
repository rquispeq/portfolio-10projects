import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ProjectActions({ demoUrl, githubUrl, variant = "default" }) {
  const buttonVariant = variant === "featured" ? "default" : "outline"

  return (
    <div className="flex gap-3">
      {demoUrl && (
        <Button variant={buttonVariant} size="sm" asChild>
          <a href={demoUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4 mr-2" />
            Demo
          </a>
        </Button>
      )}
      {githubUrl && (
        <Button className="hover:bg-stone-950" variant="outline" size="sm" asChild>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4 mr-2" />
            Código
          </a>
        </Button>
      )}
    </div>
  )
}
