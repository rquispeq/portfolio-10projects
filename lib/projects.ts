export interface ProjectData {
  id: number
  title: string
  description: string
  technologies: string[]
  image: string
  demoUrl: string
  githubUrl: string
  featured: boolean
}

export const projectsData: ProjectData[] = [
  {
    id: 1,
    title: "E-commerce Dashboard",
    description:
      "Panel de administración completo para tienda online con análisis en tiempo real, gestión de inventario y procesamiento de pagos.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "/modern-e-commerce-dashboard-with-charts-and-analyt.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Aplicación de gestión de tareas con colaboración en tiempo real, notificaciones push y sincronización offline.",
    technologies: ["Vue.js", "Express", "Socket.io", "PWA"],
    image: "/task-management-interface-with-kanban-board-and-co.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Analytics",
    description:
      "Dashboard meteorológico con visualización de datos, predicciones y alertas personalizadas basadas en ubicación.",
    technologies: ["React", "D3.js", "API REST", "Charts"],
    image: "/weather-dashboard-with-charts-and-forecast-data-vi.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Mobile Banking UI",
    description:
      "Interfaz de usuario para aplicación bancaria móvil con autenticación biométrica y transacciones seguras.",
    technologies: ["React Native", "TypeScript", "Redux", "Biometrics"],
    image: "/mobile-banking-app-interface-with-secure-transacti.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Design System",
    description:
      "Sistema de diseño completo con componentes reutilizables, tokens de diseño y documentación interactiva.",
    technologies: ["Storybook", "Sass", "Figma", "Web Components"],
    image: "/design-system-components-library-with-buttons-card.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Crypto Portfolio Tracker",
    description:
      "Seguimiento de portafolio de criptomonedas con análisis de rendimiento, alertas de precio y noticias del mercado.",
    technologies: ["Next.js", "TailwindCSS", "API", "WebSocket"],
    image: "/cryptocurrency-portfolio-tracker-with-price-charts.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 7,
    title: "Authentication System",
    description: "Sistema de autenticación robusto con OAuth, 2FA, gestión de sesiones y recuperación de contraseñas.",
    technologies: ["Node.js", "JWT", "OAuth", "Redis"],
    image: "/secure-authentication-system-with-login-forms-and-.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 8,
    title: "Real-time Chat App",
    description: "Aplicación de chat en tiempo real con salas privadas, compartir archivos y videollamadas integradas.",
    technologies: ["Socket.io", "WebRTC", "Express", "MongoDB"],
    image: "/real-time-chat-application-with-message-bubbles-an.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 9,
    title: "AI Content Generator",
    description:
      "Generador de contenido impulsado por IA para blogs, redes sociales y marketing con plantillas personalizables.",
    technologies: ["OpenAI API", "React", "Python", "FastAPI"],
    image: "/ai-content-generator-interface-with-text-editor-an.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 10,
    title: "Data Visualization Tool",
    description:
      "Herramienta de visualización de datos interactiva con múltiples tipos de gráficos y exportación de reportes.",
    technologies: ["D3.js", "Canvas", "CSV Parser", "PDF Export"],
    image: "/data-visualization-dashboard-with-interactive-char.png",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
  },
]
