import { cn } from "@/lib/utils"

export function PropinAppLogo({ className, size = "default" }: { className?: string; size?: "sm" | "default" | "lg" }) {
  const sizes = {
    sm: "h-7",
    default: "h-8",
    lg: "h-10",
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn("relative flex items-center justify-center rounded-xl bg-primary", sizes[size], size === "sm" ? "w-7" : size === "lg" ? "w-10" : "w-8")}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={cn("text-primary-foreground", size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5")}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      </div>
      <span className={cn("font-semibold tracking-tight text-foreground", size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-xl")}>
        PropinApp
      </span>
    </div>
  )
}
