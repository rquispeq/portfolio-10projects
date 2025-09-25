"use client"

import { Globe, Zap, Database, Smartphone, Palette, Code2, Shield, Cpu } from "lucide-react"
import { Header } from "@/components/organisms/Header"
import { HeroSection } from "@/components/organisms/HeroSection"
import { Footer } from "@/components/organisms/Footer"
import { ProjectsTemplate } from "@/components/templates/ProjectsTemplate"
import { useProjects } from "@/hooks/useProjects"

const IconFactory = {
  createIcon: (id) => {
    const iconMap = {
      1: <Globe className="h-6 w-6" />,
      2: <Zap className="h-6 w-6" />,
      3: <Database className="h-6 w-6" />,
      4: <Smartphone className="h-6 w-6" />,
      5: <Palette className="h-6 w-6" />,
      6: <Code2 className="h-6 w-6" />,
      7: <Shield className="h-6 w-6" />,
      8: <Zap className="h-6 w-6" />,
      9: <Cpu className="h-6 w-6" />,
      10: <Database className="h-6 w-6" />,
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
