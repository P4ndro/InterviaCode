"use client"

import type { CallRecording } from "@stream-io/video-client"
import { useStreamVideoClient } from "@stream-io/video-react-sdk"
import { Clapperboard, Sparkles } from "lucide-react"
import { useCallback, useEffect, useState } from "react"

import { LoaderUI } from "@/components/LoaderUi"
import RecordingCard from "@/components/RecordingCard"
import { cn } from "@/lib/utils"

export function RecordingsView() {
  const client = useStreamVideoClient()
  const [recordings, setRecordings] = useState<CallRecording[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!client) {
      setLoading(false)
      setRecordings([])
      return
    }
    setLoading(true)
    setError(null)
    try {
      const { calls } = await client.queryCalls({ limit: 40 })
      const batches = await Promise.all(
        calls.map(async (call) => {
          try {
            const c = client.call(call.type, call.id)
            const { recordings: recs } = await c.listRecordings()
            return recs
          } catch {
            return []
          }
        })
      )
      const merged = batches.flat()
      merged.sort((a, b) => {
        const ta = new Date(a.start_time).getTime()
        const tb = new Date(b.start_time).getTime()
        return tb - ta
      })
      setRecordings(merged)
    } catch (e) {
      console.error(e)
      setError("Could not load recordings. Try again later.")
      setRecordings([])
    } finally {
      setLoading(false)
    }
  }, [client])

  useEffect(() => {
    void load()
  }, [load])

  if (!client) {
    return (
      <div
        className={cn(
          "rounded-2xl border border-border/50 bg-card/60 px-8 py-10 text-center shadow-lg ring-1 ring-black/5 backdrop-blur-md dark:ring-white/10"
        )}
      >
        <p className="text-sm text-muted-foreground">
          Video is not configured. Add{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
            NEXT_PUBLIC_STREAM_API_KEY
          </code>{" "}
          to use recordings.
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <LoaderUI label="Loading recordings…" size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-destructive/30 bg-destructive/5 px-6 py-8 text-center text-sm text-destructive">
        {error}
      </div>
    )
  }

  if (recordings.length === 0) {
    return (
      <div
        className={cn(
          "rounded-2xl border border-dashed border-border/70 bg-muted/20 px-8 py-14 text-center dark:bg-muted/10"
        )}
      >
        <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Clapperboard className="size-6" aria-hidden />
        </div>
        <p className="font-medium text-foreground">No recordings yet</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Completed call recordings will show up here when available.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
      {recordings.map((r) => (
        <RecordingCard
          key={`${r.filename}-${r.session_id}-${r.start_time}`}
          recording={r}
        />
      ))}
    </div>
  )
}

export function RecordingsPageHeader() {
  return (
    <header className="mb-8 sm:mb-10">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
        <Sparkles className="size-3.5 text-primary" aria-hidden />
        Library
      </div>
      <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Recordings
      </h1>
      <p className="mt-2 max-w-xl text-pretty text-sm text-muted-foreground sm:text-base">
        Replay past sessions and share links with your team.
      </p>
    </header>
  )
}
