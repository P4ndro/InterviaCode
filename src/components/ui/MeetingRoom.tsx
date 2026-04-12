"use client"

import { CallingState } from "@stream-io/video-client"
import {
  CallControls,
  CallParticipantsList,
  PaginatedGridLayout,
  RecordingInProgressNotification,
  SpeakerLayout,
  StreamTheme,
  useCallStateHooks,
} from "@stream-io/video-react-sdk"
import { LayoutGrid, LayoutTemplate, Users } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

import EndCallButton from "@/components/EndCallButton"
import { LoaderUI } from "@/components/LoaderUi"
import { buttonVariants } from "@/components/ui/button"
import { Button } from "@/components/ui/button"
import { CodeEditor } from "@/components/ui/CodeEditor"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { cn } from "@/lib/utils"

export function MeetingRoom() {
  const router = useRouter()
  const [layout, setLayout] = useState<"grid" | "speaker">("speaker")
  const [showParticipants, setShowParticipants] = useState(false)
  const { useCallCallingState } = useCallStateHooks()
  const callingState = useCallCallingState()

  if (callingState !== CallingState.JOINED) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center py-12">
        <div
          className={cn(
            "rounded-2xl border border-border/50 bg-card/60 px-10 py-12 shadow-lg ring-1 ring-black/5 backdrop-blur-md",
            "dark:ring-white/10"
          )}
        >
          <LoaderUI label="Connecting to the room…" size="lg" />
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "home-ambient relative -mx-4 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden sm:-mx-6 lg:-mx-8"
      )}
    >
      <div
        className={cn(
          "relative z-10 flex min-h-0 min-w-0 flex-1 flex-col px-3 py-3 sm:px-5 sm:py-4 lg:px-6 lg:py-5"
        )}
      >
        <ResizablePanelGroup
          orientation="horizontal"
          className="min-h-0 min-w-0 flex-1"
        >
          {/* Video: stay in document flow so the panel gets real height (absolute alone can collapse). */}
          <ResizablePanel
            defaultSize="58%"
            minSize="35%"
            maxSize="85%"
            className="flex min-h-[min(45dvh,380px)] min-w-0 flex-col"
          >
            <StreamTheme
              className={cn(
                "relative flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border/50 bg-zinc-950/90 shadow-lg ring-1 ring-black/20",
                "dark:bg-zinc-950/95 dark:ring-white/10"
              )}
            >
              <RecordingInProgressNotification />
              <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-black/40">
                {layout === "grid" ? (
                  <PaginatedGridLayout />
                ) : (
                  <SpeakerLayout />
                )}
              </div>

              {showParticipants ? (
                <div
                  className={cn(
                    "absolute inset-y-0 right-0 z-30 flex w-[min(100%,280px)] flex-col border-l border-border/50 bg-background/95 shadow-xl backdrop-blur-md",
                    "supports-backdrop-filter:bg-background/75"
                  )}
                >
                  <CallParticipantsList
                    onClose={() => setShowParticipants(false)}
                  />
                </div>
              ) : null}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center pb-3 pt-10">
                <div className="pointer-events-auto w-full max-w-[min(100%,36rem)] px-2">
                  <div
                    className={cn(
                      "flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border/60 bg-card/90 px-2 py-2 shadow-md backdrop-blur-md sm:gap-2.5 sm:px-3",
                      "dark:bg-card/85"
                    )}
                  >
                    <CallControls onLeave={() => router.push("/")} />
                    <div className="hidden h-8 w-px bg-border/70 sm:block" />
                    <DropdownMenu modal={false}>
                      <DropdownMenuTrigger
                        className={cn(
                          buttonVariants({
                            variant: "outline",
                            size: "icon",
                          }),
                          "size-10 shrink-0 rounded-xl border-border/60"
                        )}
                        aria-label="Video layout"
                      >
                        <LayoutTemplate className="size-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="center" className="z-100 min-w-40">
                        <DropdownMenuItem onClick={() => setLayout("speaker")}>
                          <LayoutTemplate className="size-4 opacity-70" />
                          Speaker view
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setLayout("grid")}>
                          <LayoutGrid className="size-4 opacity-70" />
                          Grid view
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className={cn(
                        "size-10 shrink-0 rounded-xl border-border/60",
                        showParticipants && "border-primary/40 bg-primary/10"
                      )}
                      onClick={() => setShowParticipants((v) => !v)}
                      aria-pressed={showParticipants}
                      aria-label={
                        showParticipants
                          ? "Hide participants"
                          : "Show participants"
                      }
                    >
                      <Users className="size-4" />
                    </Button>

                    <EndCallButton />
                  </div>
                </div>
              </div>
            </StreamTheme>
          </ResizablePanel>

          <ResizableHandle
            withHandle
            className="relative z-50 mx-1 w-3 shrink-0 rounded-full border border-border/60 bg-muted/80 shadow-sm after:w-4"
          />

          <ResizablePanel
            defaultSize="42%"
            minSize="15%"
            maxSize="65%"
            className="min-h-0 min-w-0"
          >
            <div className="h-full min-h-0 min-w-0 overflow-hidden">
              <CodeEditor />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}
