"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { parseMeetingId } from "@/lib/meeting"

export function NewCallDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()

  const handleStart = () => {
    const id = crypto.randomUUID()
    onOpenChange(false)
    router.push(`/meeting/${id}`)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Start a new meeting?</DialogTitle>
          <DialogDescription>
            A new room will be created and you&apos;ll join right away.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose
            type="button"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Cancel
          </DialogClose>
          <Button type="button" size="lg" onClick={handleStart}>
            Start meeting
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function JoinInterviewDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const [value, setValue] = useState("")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) {
      setValue("")
      setError(null)
    }
  }, [open])

  const handleJoin = () => {
    const id = parseMeetingId(value)
    if (!id) {
      setError("Paste a valid interview link or meeting ID.")
      return
    }
    setError(null)
    onOpenChange(false)
    router.push(`/meeting/${id}`)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Join interview</DialogTitle>
          <DialogDescription>
            Paste the invitation link or enter the meeting ID you received.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <label htmlFor="join-meeting-link" className="sr-only">
            Interview link or meeting ID
          </label>
          <input
            id="join-meeting-link"
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (error) setError(null)
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleJoin()
            }}
            placeholder="https://…/meeting/… or meeting ID"
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
            autoComplete="off"
          />
          {error ? (
            <p className="text-sm text-destructive" role="status">
              {error}
            </p>
          ) : null}
        </div>
        <DialogFooter>
          <DialogClose
            type="button"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Cancel
          </DialogClose>
          <Button type="button" size="lg" onClick={handleJoin}>
            Join
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
