"use client"

import type { CallRecording } from "@stream-io/video-client"
import {
  Calendar,
  Clock,
  Copy,
  Play,
} from "lucide-react"
import toast from "react-hot-toast"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import { calculateRecordingDuration, cn } from "@/lib/utils"

function formatRecordingDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return "Unknown"
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(d)
}

export default function RecordingCard({ recording }: { recording: CallRecording }) {
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(recording.url)
      toast.success("Recording link copied")
    } catch {
      toast.error("Could not copy link")
    }
  }

  const formattedStartTime = recording.start_time
    ? formatRecordingDate(recording.start_time)
    : "Unknown"

  const duration =
    recording.start_time && recording.end_time
      ? calculateRecordingDuration(recording.start_time, recording.end_time)
      : "Unknown duration"

  return (
    <Card
      className={cn(
        "group flex flex-col overflow-hidden border-0 bg-card/70 shadow-lg ring-1 ring-black/5 transition-all duration-200",
        "hover:-translate-y-0.5 hover:shadow-xl hover:ring-primary/15",
        "dark:bg-card/55 dark:ring-white/10 dark:hover:ring-primary/25",
        "rounded-2xl sm:rounded-3xl"
      )}
    >
      <CardHeader className="space-y-2 border-b border-border/40 bg-linear-to-b from-muted/25 to-transparent px-4 pb-3 pt-4 sm:px-5 sm:pt-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <Calendar className="size-3.5 shrink-0 text-primary/80" aria-hidden />
            <span>{formattedStartTime}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <Clock className="size-3.5 shrink-0 text-primary/80" aria-hidden />
            <span>{duration}</span>
          </div>
          {recording.filename ? (
            <p className="truncate font-mono text-[11px] text-muted-foreground/90 sm:text-xs">
              {recording.filename}
            </p>
          ) : null}
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-5">
        <button
          type="button"
          className={cn(
            "relative flex w-full cursor-pointer aspect-video items-center justify-center overflow-hidden rounded-xl bg-muted/40 ring-1 ring-inset ring-black/5 transition-all",
            "hover:ring-primary/25 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            "dark:bg-muted/25 dark:ring-white/10"
          )}
          onClick={() => window.open(recording.url, "_blank", "noopener,noreferrer")}
        >
          <div className="absolute inset-0 bg-linear-to-t from-background/30 to-transparent" />
          <div
            className={cn(
              "relative flex size-14 items-center justify-center rounded-full bg-background/95 shadow-md ring-1 ring-border/60 transition-all",
              "group-hover:scale-105 group-hover:bg-primary group-hover:ring-primary/30"
            )}
          >
            <Play
              className="size-7 text-primary transition-colors group-hover:text-primary-foreground"
              fill="currentColor"
              aria-hidden
            />
          </div>
          <span className="sr-only">Open recording</span>
        </button>
      </CardContent>

      <CardFooter className="flex flex-col gap-2 border-t border-border/40 bg-muted/10 px-4 py-4 sm:flex-row sm:px-5">
        <Button
          type="button"
          className="w-full rounded-xl sm:flex-1"
          onClick={() => window.open(recording.url, "_blank", "noopener,noreferrer")}
        >
          <Play className="mr-2 size-4" aria-hidden />
          Play recording
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="shrink-0 rounded-xl border-border/60"
          onClick={() => void handleCopyLink()}
          aria-label="Copy recording link"
        >
          <Copy className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
