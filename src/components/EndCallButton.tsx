"use client"

import { useCall, useCallStateHooks } from "@stream-io/video-react-sdk"
import { useMutation, useQuery } from "convex/react"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

import { api } from "../../convex/_generated/api"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type EndCallButtonProps = {
  className?: string
}

export default function EndCallButton({ className }: EndCallButtonProps) {
  const call = useCall()
  const router = useRouter()
  const { useLocalParticipant } = useCallStateHooks()
  const localParticipant = useLocalParticipant()

  const updateInterviewStatus = useMutation(api.interview.updateInterviewStatus)

  const interview = useQuery(
    api.interview.getInterviewByStreamCallId,
    call?.id ? { streamCalledId: call.id } : "skip"
  )

  if (!call || interview === undefined) return null

  if (interview === null) return null

  const createdById = call.state.createdBy?.id
  const isMeetingOwner =
    createdById != null && localParticipant?.userId === createdById

  if (!isMeetingOwner) return null

  const endCall = async () => {
    try {
      await call.endCall()
      await updateInterviewStatus({
        interviewId: interview._id,
        status: "completed",
      })
      router.push("/")
      toast.success("Meeting ended for everyone")
    } catch (error) {
      console.error(error)
      toast.error("Failed to end meeting")
    }
  }

  return (
    <Button
      type="button"
      variant="destructive"
      className={cn("h-10 shrink-0 rounded-xl px-4 text-sm font-medium", className)}
      onClick={() => void endCall()}
    >
      End meeting
    </Button>
  )
}
