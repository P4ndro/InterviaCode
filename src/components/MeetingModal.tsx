"use client"

import { useState } from "react"
import useMeetingActions from "@/hooks/userMeetingActions"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

interface MeetingModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  isJoinMeeting: boolean
}

export default function MeetingModal({
  isOpen,
  onClose,
  title,
  isJoinMeeting,
}: MeetingModalProps) {
  const [meetingUrl, setMeetingUrl] = useState("")

  const { createInstantMeeting, joinMeeting } = useMeetingActions();


  const handleStart = () => {
    if (isJoinMeeting) {
      //get the meeting id from the url
      const meetingId = meetingUrl.split("/").pop()
      if (meetingId) joinMeeting(meetingId)
    } else {
      createInstantMeeting()
    }

    setMeetingUrl("");
    onClose();
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          {isJoinMeeting ? (
            <Input
              placeholder="Paste meeting link here..."
              value={meetingUrl}
              onChange={(e) => setMeetingUrl(e.target.value)}
            />
          ) : null}

          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleStart}
              disabled={isJoinMeeting && !meetingUrl.trim()}
            >
              {isJoinMeeting ? "Join Meeting" : "Start Meeting"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
