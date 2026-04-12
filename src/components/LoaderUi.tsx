"use client"

import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

export type LoaderUIProps = {
  className?: string
  /** Announced to screen readers */
  label?: string
  /** Center in the full viewport (e.g. app shell while Stream client initializes) */
  fullScreen?: boolean
  /** Spinner size */
  size?: "sm" | "md" | "lg"
}

const sizeClass = {
  sm: "size-5",
  md: "size-8",
  lg: "size-10",
} as const

export function LoaderUI({
  className,
  label = "Loading…",
  fullScreen = false,
  size = "md",
}: LoaderUIProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        "flex items-center justify-center",
        fullScreen &&
          "min-h-dvh w-full bg-background text-muted-foreground",
        className
      )}
    >
      <Loader2
        className={cn("animate-spin text-muted-foreground", sizeClass[size])}
        aria-hidden
      />
      <span className="sr-only">{label}</span>
    </div>
  )
}