"use client"

import { Globe, Zap, Database, Smartphone, Palette, Code2, Shield, Cpu, PartyPopper, RectangleEllipsis, BookOpenCheck, CookingPot, ListTodo, Github, NotebookPen, CloudDrizzle, Clapperboard, LineSquiggle  } from "lucide-react"
import { Header } from "@/components/organisms/Header"
import { HeroSection } from "@/components/organisms/HeroSection"
import { Footer } from "@/components/organisms/Footer"
import { ProjectsTemplate } from "@/components/templates/ProjectsTemplate"
import { useProjects } from "@/hooks/useProjects"

const IconFactory = {
  createIcon: (id) => {
    const iconMap = {
      1: <PartyPopper className="h-6 w-6" />,
      2: <RectangleEllipsis className="h-6 w-6" />,
      3: <BookOpenCheck className="h-6 w-6" />,
      4: <CookingPot className="h-6 w-6" />,
      5: <ListTodo className="h-6 w-6" />,
      6: <Github className="h-6 w-6" />,
      7: <NotebookPen className="h-6 w-6" />,
      8: <LineSquiggle className="h-6 w-6" />,
      9: <CloudDrizzle className="h-6 w-6" />,
      10: <Clapperboard className="h-6 w-6" />,
    }
    return iconMap[id] || <Code2 className="h-6 w-6" />
  },
}

export default function ProjectsPage() {
  const { featuredProjects, otherProjects, loading, error } = useProjects()

  const transformProjects = (projects) => {
    return projects.map((project) => ({
      ...project,
      icon: IconFactory.createIcon(project.id),
    }))
  }

  const transformedFeatured = transformProjects(featuredProjects)
  const transformedOther = transformProjects(otherProjects)

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Cargando proyectos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button onClick={() => window.location.reload()} className="text-blue-600 hover:underline">
            Intentar de nuevo
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ProjectsTemplate featuredProjects={transformedFeatured} otherProjects={transformedOther} />
      <Footer />
    </div>
  )
}
