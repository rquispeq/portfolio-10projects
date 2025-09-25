import { ProjectIcon } from "@/components/atoms/ProjectIcon"

export function ProjectHeader({ icon, title, className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <ProjectIcon
        icon={icon}
        className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400"
      />
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
    </div>
  )
}
