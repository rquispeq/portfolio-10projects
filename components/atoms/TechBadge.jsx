export function TechBadge({ tech, variant = "default" }) {
  const variants = {
    default: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    featured: "bg-blue-600 text-white",
  }

  return <span className={`px-2 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>{tech}</span>
}
