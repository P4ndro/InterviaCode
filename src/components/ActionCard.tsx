"use client"

import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { QUICK_ACTIONS } from "@/constants"
import type { QuickActionType } from "@/constants"
import MeetingModal from "@/components/MeetingModal"

function quickActionIconClass(color: QuickActionType["color"]): string {
  switch (color) {
    case "primary":
      return "text-primary"
    case "purple-500":
      return "text-purple-500 dark:text-purple-400"
    case "blue-500":
      return "text-blue-500 dark:text-blue-400"
    case "orange-500":
      return "text-orange-500 dark:text-orange-400"
    default:
      return "text-foreground"
  }
}

const cardClassName = cn(
  "group flex h-full w-full flex-col gap-3 rounded-2xl border border-border/60 p-5 text-left shadow-sm ring-1 ring-black/3 transition-all duration-200",
  "bg-card/50 backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-md",
  "dark:ring-white/6 dark:hover:border-primary/30",
  "bg-linear-to-br"
)

function ActionCardBody({ action }: { action: QuickActionType }) {
  const Icon = action.icon
  return (
    <div className="flex items-start gap-4">
      <div
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-background/80 shadow-inner",
          "transition-colors group-hover:border-primary/20",
          quickActionIconClass(action.color)
        )}
      >
        <Icon className="size-5" aria-hidden />
      </div>
      <div className="min-w-0 flex-1 space-y-1.5 text-left">
        <h3 className="font-semibold leading-snug tracking-tight text-foreground">
          {action.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {action.description}
        </p>
      </div>
    </div>
  )
}

export function ActionCard({ action }: { action: QuickActionType }) {
  const [newCallOpen, setNewCallOpen] = useState(false)
  const [joinOpen, setJoinOpen] = useState(false)

  if (action.kind === "link") {
    return (
      <Link
        href={action.href}
        className={cn(cardClassName, action.gradient)}
      >
        <ActionCardBody action={action} />
      </Link>
    )
  }

  if (action.kind === "new-call") {
    return (
      <>
        <button
          type="button"
          onClick={() => setNewCallOpen(true)}
          className={cn(cardClassName, action.gradient)}
        >
          <ActionCardBody action={action} />
        </button>
        <MeetingModal
          isOpen={newCallOpen}
          onClose={() => setNewCallOpen(false)}
          title="Start a new meeting?"
          isJoinMeeting={false}
        />
      </>
    )
  }

  if (action.kind === "join-interview") {
    return (
      <>
        <button
          type="button"
          onClick={() => setJoinOpen(true)}
          className={cn(cardClassName, action.gradient)}
        >
          <ActionCardBody action={action} />
        </button>
        <MeetingModal
          isOpen={joinOpen}
          onClose={() => setJoinOpen(false)}
          title="Join interview"
          isJoinMeeting={true}
        />
      </>
    )
  }

  return null
}

export function QuickActionsGrid() {
  return (
    <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:gap-5">
      {QUICK_ACTIONS.map((action) => (
        <ActionCard key={action.title} action={action} />
      ))}
    </div>
  )
}
