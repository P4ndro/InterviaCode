"use client"

import { CallingState } from "@stream-io/video-client"
import {
  DeviceSettings,
  useCall,
  VideoPreview,
} from "@stream-io/video-react-sdk"
import {
  ArrowRight,
  Camera,
  Check,
  Copy,
  Mic,
  Settings2,
  Sparkles,
} from "lucide-react"
import type { ReactNode } from "react"
import { useEffect, useRef, useState } from "react"

import { LoaderUI } from "@/components/LoaderUi"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

export function MeetingSetup({
  onSetupComplete,
}: {
  onSetupComplete: () => void
}) {
  const [isCameraDisabled, setIsCameraDisabled] = useState(false)
  const [isMicDisabled, setIsMicDisabled] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isJoining, setIsJoining] = useState(false)
  const joinLockRef = useRef(false)

  const call = useCall()

  useEffect(() => {
    if (!call) return
    if (isCameraDisabled) void call.camera.disable()
    else void call.camera.enable()
  }, [isCameraDisabled, call])

  useEffect(() => {
    if (!call) return
    if (isMicDisabled) void call.microphone.disable()
    else void call.microphone.enable()
  }, [isMicDisabled, call])

  const handleJoin = async () => {
    if (!call || joinLockRef.current || isJoining) return

    const { callingState } = call.state
    if (callingState === CallingState.JOINED) {
      onSetupComplete()
      return
    }
    if (
      callingState === CallingState.JOINING ||
      callingState === CallingState.RECONNECTING
    ) {
      return
    }

    joinLockRef.current = true
    setIsJoining(true)
    try {
      await call.join()
      onSetupComplete()
    } catch (err) {
      console.error(err)
      joinLockRef.current = false
      setIsJoining(false)
    }
  }

  const copyMeetingId = () => {
    if (!call?.id) return
    void navigator.clipboard.writeText(call.id)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  if (!call) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="rounded-2xl border border-border/50 bg-card/60 px-10 py-12 shadow-lg ring-1 ring-black/5 backdrop-blur-md dark:ring-white/10">
          <LoaderUI label="Preparing your lobby…" size="lg" />
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "home-ambient relative min-h-screen overflow-x-hidden py-10 sm:py-12 lg:py-16"
      )}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <header className="mb-10 text-center sm:mb-12 sm:text-left">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm">
            <Sparkles className="size-3.5 text-primary" aria-hidden />
            Pre-call lobby
          </div>
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready when you are
          </h1>
          <p className="mt-2 max-w-xl text-pretty text-sm text-muted-foreground sm:text-base">
            Tune your camera and mic, then step into the room with confidence.
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Preview — wider on large screens */}
          <Card
            className={cn(
              "flex flex-col overflow-hidden border-0 bg-card/70 shadow-xl ring-1 ring-black/5 backdrop-blur-xl lg:col-span-7",
              "dark:bg-card/50 dark:ring-white/10",
              "rounded-2xl sm:rounded-3xl"
            )}
          >
            <CardHeader className="space-y-1 border-b border-border/40 bg-linear-to-b from-muted/30 to-transparent px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle className="text-lg font-semibold tracking-tight sm:text-xl">
                    Camera preview
                  </CardTitle>
                  <CardDescription className="mt-1 text-sm">
                    Frame yourself clearly — others see this before you join.
                  </CardDescription>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  Live preview
                </span>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-4 sm:p-6">
              <div
                className={cn(
                  "relative flex-1 overflow-hidden rounded-2xl bg-muted/30 shadow-inner ring-1 ring-inset ring-black/5",
                  "dark:ring-white/10",
                  "min-h-[260px] sm:min-h-[320px] lg:min-h-[min(420px,50vh)]"
                )}
              >
                <div className="absolute inset-0 bg-linear-to-t from-background/20 via-transparent to-transparent" />
                <div className="absolute inset-0">
                  <VideoPreview className="h-full w-full object-cover" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Controls */}
          <Card
            className={cn(
              "flex flex-col border-0 bg-card/70 shadow-xl ring-1 ring-black/5 backdrop-blur-xl lg:col-span-5",
              "dark:bg-card/50 dark:ring-white/10",
              "rounded-2xl sm:rounded-3xl"
            )}
          >
            <CardHeader className="space-y-3 border-b border-border/40 bg-linear-to-b from-muted/30 to-transparent px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
              <CardTitle className="text-lg font-semibold tracking-tight sm:text-xl">
                Meeting details
              </CardTitle>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1 rounded-xl border border-border/50 bg-muted/25 px-3 py-2.5 font-mono text-[11px] leading-relaxed break-all text-foreground/90 sm:text-xs">
                  {call.id}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="shrink-0 gap-1.5 rounded-lg border-border/60"
                  onClick={() => copyMeetingId()}
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      Copy ID
                    </>
                  )}
                </Button>
              </div>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col justify-between gap-8 px-5 py-6 sm:px-6">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Devices
                </p>
                <ControlRow
                  icon={<Camera className="size-5" />}
                  label="Camera"
                  status={isCameraDisabled ? "Off" : "On"}
                  switchChecked={!isCameraDisabled}
                  onSwitchChange={(on) => setIsCameraDisabled(!on)}
                />
                <ControlRow
                  icon={<Mic className="size-5" />}
                  label="Microphone"
                  status={isMicDisabled ? "Off" : "On"}
                  switchChecked={!isMicDisabled}
                  onSwitchChange={(on) => setIsMicDisabled(!on)}
                />
                <SettingsRow>
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm ring-1 ring-primary/10">
                      <Settings2 className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium leading-tight">Device settings</p>
                      <p className="text-sm text-muted-foreground">
                        Pick camera, mic &amp; speakers
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 [&_button]:rounded-lg [&_button]:shadow-sm">
                    <DeviceSettings />
                  </div>
                </SettingsRow>
              </div>

              <div className="space-y-4 border-t border-border/40 pt-6">
                <Button
                  type="button"
                  className={cn(
                    "h-12 w-full rounded-xl text-base font-semibold shadow-md transition-all duration-200",
                    "hover:shadow-lg hover:brightness-[1.03] active:scale-[0.99]",
                    "dark:hover:brightness-110"
                  )}
                  size="lg"
                  disabled={isJoining}
                  onClick={() => void handleJoin()}
                >
                  <span className="flex items-center justify-center gap-2">
                    {isJoining ? "Joining…" : "Join meeting"}
                    {!isJoining ? (
                      <ArrowRight className="size-4 opacity-90" aria-hidden />
                    ) : null}
                  </span>
                </Button>
                <p className="text-center text-xs leading-relaxed text-muted-foreground">
                  Connection is encrypted. Relax — you&apos;re in good company.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ControlRow({
  icon,
  label,
  status,
  switchChecked,
  onSwitchChange,
}: {
  icon: ReactNode
  label: string
  status: string
  switchChecked: boolean
  onSwitchChange: (checked: boolean) => void
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-2xl border border-border/40 bg-muted/15 px-4 py-3.5",
        "transition-colors duration-200 hover:border-border/70 hover:bg-muted/25",
        "dark:bg-muted/10 dark:hover:bg-muted/20"
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm ring-1 ring-primary/10">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="font-medium leading-tight">{label}</p>
          <p
            className={cn(
              "text-sm",
              status === "On"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-muted-foreground"
            )}
          >
            {status}
          </p>
        </div>
      </div>
      <Switch checked={switchChecked} onCheckedChange={onSwitchChange} />
    </div>
  )
}

function SettingsRow({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 rounded-2xl border border-border/40 bg-muted/15 px-4 py-3.5",
        "transition-colors duration-200 hover:border-border/70 hover:bg-muted/25",
        "dark:bg-muted/10 dark:hover:bg-muted/20"
      )}
    >
      {children}
    </div>
  )
}

export default MeetingSetup
