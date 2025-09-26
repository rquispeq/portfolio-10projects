import { NextResponse } from "next/server"

class ProjectRepository {
  static getProjects() {
    return [
      {
        id: 1,
        name: "Countdown Timer",
        description:
          "Página con cuenta regresiva hasta la fecha de año nuevo.",
        technologies: ["Javascript"],
        image: "/countdown_timer.png",
        demoUrl: "https://rquispeq.github.io/10projectsjs/countdown_timer/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: false,
      },
      {
        id: 2,
        name: "Password Generator",
        description:
          "Aplicación web para generar passwords con múltiples opciones.",
        technologies: ["Javascript"],
        image: "/password_generator.png",
        demoUrl: "https://rquispeq.github.io/10projectsjs/password_generator/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: false,
      },
      {
        id: 3,
        name: "Quiz App",
        description: "Cuestionario de preguntas de opción múltiple.",
        technologies: ["Javascript"],
        image: "/quizz_app.png",
        demoUrl: "https://rquispeq.github.io/10projectsjs/quizz_app/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: false,
      },
      {
        id: 4,
        name: "Recipe App",
        description: "Sitio web de recetas fijo. Solo diseño.",
        technologies: ["Javascript"],
        image: "/recipe_app.png",
        demoUrl: "https://rquispeq.github.io/10projectsjs/recipe_app/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: false,
      },
      {
        id: 5,
        name: "Todo App",
        description:
          "Aplicación de notas ToDo para agregar y eliminar.",
        technologies: ["Javascript"],
        image: "/todo_app.png",
        demoUrl: "https://rquispeq.github.io/10projectsjs/todo_app/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: false,
      },
      {
        id: 6,
        name: "Github Profiles App",
        description:
          "Buscador de perfiles de GitHub que muestra información básica, links a redes sociales y repositorios.",
        technologies: ["React"],
        image: "/github_profile.png",
        demoUrl: "https://github-profile-brown-nine.vercel.app/",
        githubUrl: "https://github.com/rquispeq/github_profile",
        featured: true,
      },
      {
        id: 7,
        name: "Notes App",
        description: "Sistema de notas dinámico que puede agregar o eliminar visualmente.",
        technologies: ["Javascript"],
        image: "/notes_app.png",
        demoUrl: "https://rquispeq.github.io/10projectsjs/notes_app/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: false,
      },
      {
        id: 8,
        name: "Drawing App",
        description: "Aplicación de dibujo en Javascript usando canvas, con opción de cambiar el tamaño de pincel, el color y limpiar la pantalla.",
        technologies: ["Javascript"],
        image: "/drawing_app.png",
        demoUrl: "https://rquispeq.github.io/10projectsjs/drawing_app/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: false,
      },
      {
        id: 9,
        name: "Weather App",
        description: "Buscador de climas por ciudades a nivel mundial. Con predicción de los proximos 5 días.",
        technologies: ["React", "Nextjs"],
        image: "/weather_app.png",
        demoUrl: "https://10projectsjs.vercel.app/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: true,
      },
      {
        id: 10,
        name: "Movie App",
        description:
          "Buscador de películas por título. Mostrando el ranking, sinopsis, imágenes y actores.",
        technologies: ["Javascript"],
        image: "/movie_app.png",
        demoUrl: "https://movieapp-nine-beryl.vercel.app/",
        githubUrl: "https://github.com/rquispeq/10projectsjs",
        featured: true,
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
