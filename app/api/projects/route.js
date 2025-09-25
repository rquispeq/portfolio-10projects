import { NextResponse } from "next/server"

class ProjectRepository {
  static getProjects() {
    return [
      {
        id: 1,
        name: "E-commerce Dashboard",
        description:
          "Dashboard completo para gestión de tienda online con análisis en tiempo real, gestión de inventario y reportes de ventas.",
        technologies: ["React", "Node.js", "MongoDB", "Chart.js"],
        image: "/modern-e-commerce-dashboard-with-charts-and-analyt.png",
        demoUrl: "https://demo1.com",
        githubUrl: "https://github.com/usuario/proyecto1",
        featured: true,
      },
      {
        id: 2,
        name: "Task Management App",
        description:
          "Aplicación de gestión de tareas con drag & drop, colaboración en tiempo real y notificaciones push.",
        technologies: ["Vue.js", "Express", "Socket.io", "PostgreSQL"],
        image: "/task-management-interface-with-kanban-board-and-co.png",
        demoUrl: "https://demo2.com",
        githubUrl: "https://github.com/usuario/proyecto2",
        featured: true,
      },
      {
        id: 3,
        name: "Weather Dashboard",
        description: "Dashboard meteorológico con pronósticos detallados, mapas interactivos y alertas personalizadas.",
        technologies: ["React", "D3.js", "OpenWeather API", "Tailwind"],
        image: "/weather-dashboard-with-charts-and-forecast-data-vi.png",
        demoUrl: "https://demo3.com",
        githubUrl: "https://github.com/usuario/proyecto3",
        featured: true,
      },
      {
        id: 4,
        name: "Mobile Banking App",
        description: "Aplicación bancaria móvil con transferencias seguras, gestión de cuentas y análisis de gastos.",
        technologies: ["React Native", "Firebase", "Stripe", "Redux"],
        image: "/mobile-banking-app-interface-with-secure-transacti.png",
        demoUrl: "https://demo4.com",
        githubUrl: "https://github.com/usuario/proyecto4",
        featured: false,
      },
      {
        id: 5,
        name: "Design System",
        description:
          "Sistema de diseño completo con componentes reutilizables, documentación y herramientas de desarrollo.",
        technologies: ["Storybook", "Styled Components", "TypeScript", "Jest"],
        image: "/design-system-components-library-with-buttons-card.png",
        demoUrl: "https://demo5.com",
        githubUrl: "https://github.com/usuario/proyecto5",
        featured: false,
      },
      {
        id: 6,
        name: "Crypto Portfolio Tracker",
        description:
          "Seguimiento de portafolio de criptomonedas con gráficos en tiempo real y análisis de rendimiento.",
        technologies: ["Next.js", "CoinGecko API", "Recharts", "Prisma"],
        image: "/cryptocurrency-portfolio-tracker-with-price-charts.png",
        demoUrl: "https://demo6.com",
        githubUrl: "https://github.com/usuario/proyecto6",
        featured: false,
      },
      {
        id: 7,
        name: "Authentication System",
        description: "Sistema de autenticación robusto con 2FA, OAuth social y gestión avanzada de sesiones.",
        technologies: ["Node.js", "Passport.js", "JWT", "Redis"],
        image: "/secure-authentication-system-with-login-forms-and-.png",
        demoUrl: "https://demo7.com",
        githubUrl: "https://github.com/usuario/proyecto7",
        featured: false,
      },
      {
        id: 8,
        name: "Real-time Chat App",
        description: "Aplicación de chat en tiempo real con salas privadas, compartir archivos y videollamadas.",
        technologies: ["Socket.io", "WebRTC", "Express", "MongoDB"],
        image: "/real-time-chat-application-with-message-bubbles-an.png",
        demoUrl: "https://demo8.com",
        githubUrl: "https://github.com/usuario/proyecto8",
        featured: false,
      },
      {
        id: 9,
        name: "AI Content Generator",
        description: "Generador de contenido con IA para blogs, redes sociales y marketing con múltiples plantillas.",
        technologies: ["OpenAI API", "React", "Python", "FastAPI"],
        image: "/ai-content-generator-interface-with-text-editor-an.png",
        demoUrl: "https://demo9.com",
        githubUrl: "https://github.com/usuario/proyecto9",
        featured: false,
      },
      {
        id: 10,
        name: "Data Visualization Tool",
        description:
          "Herramienta de visualización de datos con gráficos interactivos y exportación a múltiples formatos.",
        technologies: ["D3.js", "Python", "Pandas", "Flask"],
        image: "/data-visualization-dashboard-with-interactive-char.jpg",
        demoUrl: "https://demo10.com",
        githubUrl: "https://github.com/usuario/proyecto10",
        featured: false,
      },
    ]
  }
}

export async function GET() {
  try {
    const projects = ProjectRepository.getProjects()
    return NextResponse.json(projects)
  } catch (error) {
    console.error("[v0] Error in projects API:", error)
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 })
  }
}
