import { Code2 } from "lucide-react"
import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
          <Code2 className="h-8 w-8 text-blue-600" />
          <span className="text-xl font-bold text-slate-900 dark:text-white">10 Proyectos JS</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
