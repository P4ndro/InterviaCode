"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { SignInButton } from "@clerk/nextjs"
import { Sparkles } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useUserRole } from "@/hooks/useUserRole"
import { INTERVIEW_CATEGORY } from "@/constants"
import { QuickActionsGrid } from "@/components/ActionCard"

function InterviewPipelineChips() {
  return (
    <div className="space-y-3">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Interview pipeline
      </h2>
      <div className="rounded-xl border border-border/50 bg-muted/35 p-3 shadow-inner dark:bg-muted/25">
        <div className="flex flex-wrap gap-2">
          {INTERVIEW_CATEGORY.map((cat) => (
            <Button
              key={cat.id}
              type="button"
              variant={cat.variant}
              size="sm"
              className="shrink-0"
            >
              {cat.title}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      <span
        className="h-px w-8 shrink-0 bg-linear-to-r from-primary/50 to-transparent"
        aria-hidden
      />
      {children}
    </h2>
  )
}

export function HomeWelcome() {
  const { isLoading, isInterviewer, isCandidate } = useUserRole()

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="h-4 w-32 animate-pulse rounded bg-muted" />
            <div className="h-10 max-w-md animate-pulse rounded-lg bg-muted" />
            <div className="h-4 w-full max-w-lg animate-pulse rounded bg-muted/80" />
            <div className="h-4 w-4/5 max-w-md animate-pulse rounded bg-muted/80" />
            <div className="h-10 w-44 animate-pulse rounded-lg bg-muted" />
          </div>
          <div className="w-full shrink-0 space-y-3 lg:max-w-sm">
            <div className="h-28 animate-pulse rounded-xl bg-muted/70" />
            <div className="h-24 animate-pulse rounded-xl bg-muted/70" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-xl bg-muted/60"
            />
          ))}
        </div>
      </div>
    )
  }

  if (isInterviewer) {
    return (
      <div className="space-y-14 md:space-y-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)] lg:items-start lg:gap-12 xl:gap-14">
          <div className="min-w-0 space-y-5 text-left">
            <p className="inline-flex w-fit items-center rounded-full border border-border/60 bg-muted/45 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
              Interviewer workspace
            </p>
            <h1 className="text-foreground text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-[2.75rem] md:leading-[1.1]">
              Welcome back
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Review upcoming sessions, manage your schedule, and run interviews
              from one place.
            </p>
            <InterviewPipelineChips />
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/dashboard"
                className={cn(buttonVariants({ variant: "default", size: "lg" }))}
              >
                Open dashboard
              </Link>
              <Link
                href="/schedule"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                View schedule
              </Link>
            </div>
          </div>
          <aside className="flex w-full min-w-0 flex-col gap-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm ring-1 ring-black/4 backdrop-blur-sm dark:bg-card/50 dark:ring-white/8">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="size-4 shrink-0 text-primary" />
                </span>
                Quick tip
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Block focus time before back-to-back interviews so you have room
                to debrief and reset.
              </p>
            </div>
            <div className="rounded-2xl border border-dashed border-border/70 bg-muted/25 p-5 text-sm leading-relaxed text-muted-foreground dark:bg-muted/15">
              Need to join a live room? Use your meeting links from the schedule
              or dashboard when the session starts.
            </div>
          </aside>
        </div>
        <div className="border-t border-border/40 pt-12 md:pt-14">
          <SectionTitle>Quick actions</SectionTitle>
          <QuickActionsGrid />
        </div>
      </div>
    )
  }

  if (isCandidate) {
    return (
      <div className="space-y-14 md:space-y-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)] lg:items-start lg:gap-12 xl:gap-14">
          <div className="min-w-0 space-y-5 text-left">
            <p className="inline-flex w-fit items-center rounded-full border border-border/60 bg-muted/45 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
              Candidate home
            </p>
            <h1 className="text-foreground text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-[2.75rem] md:leading-[1.1]">
              Welcome, candidate
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              See your upcoming interviews, join sessions when it&apos;s time,
              and track what&apos;s next.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/schedule"
                className={cn(buttonVariants({ variant: "default", size: "lg" }))}
              >
                View schedule
              </Link>
              <Link
                href="/recordings"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                Recordings
              </Link>
            </div>
          </div>
          <aside className="w-full min-w-0 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm ring-1 ring-black/4 backdrop-blur-sm dark:bg-card/50 dark:ring-white/8">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="size-4 shrink-0 text-primary" />
                </span>
                Before you join
              </div>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary/60">
                <li>Test camera and mic a few minutes early.</li>
                <li>Find a quiet spot with stable internet.</li>
                <li>Keep the interview tab open until you&apos;re dismissed.</li>
              </ul>
            </div>
          </aside>
        </div>
        <div className="border-t border-border/40 pt-12 md:pt-14">
          <SectionTitle>Quick actions</SectionTitle>
          <QuickActionsGrid />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-12 md:space-y-14">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-12 xl:gap-16">
        <div className="min-w-0 space-y-5 text-left">
          <p className="inline-flex w-fit items-center rounded-full border border-border/60 bg-muted/45 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
            InterviaCode
          </p>
          <h1 className="text-foreground text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-[2.75rem] md:leading-[1.1]">
            Welcome
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            Sign in to see your personalized home, upcoming sessions, and
            role-specific tools.
          </p>
          <div className="pt-1">
            <SignInButton>
              <button
                type="button"
                className={cn(buttonVariants({ variant: "default", size: "lg" }))}
              >
                Get started
              </button>
            </SignInButton>
          </div>
        </div>
        <div className="min-w-0 lg:pt-1">
          <SectionTitle>Quick actions</SectionTitle>
          <QuickActionsGrid />
        </div>
      </div>
    </div>
  )
}
