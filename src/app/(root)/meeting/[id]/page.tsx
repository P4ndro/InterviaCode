"use client";

import { LoaderUI } from "@/components/LoaderUi";
import { MeetingRoom } from "@/components/ui/MeetingRoom";
import { MeetingSetup } from "@/components/ui/MeetingSetup"; 
import useGetCallById from "@/hooks/useGetCallById";
import { useUser } from "@clerk/nextjs";
import { StreamCall, StreamTheme } from "@stream-io/video-react-sdk"
import { useParams } from "next/navigation";
import { useState } from "react";

function MeetingPage() {
  const { id } = useParams();
  const { isLoaded } = useUser();
  const { call, isCallLoading } = useGetCallById(id as string | string[]);

  const [isSetupComplete, setIsSetupComplete] = useState(false);

  if (!isLoaded || isCallLoading) return <LoaderUI />

  if (!call) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-2xl font-semibold">Meeting not found</p>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col">
      <StreamCall call={call}>
        <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col">
          {!isSetupComplete ? (
            <StreamTheme>
              <MeetingSetup onSetupComplete={() => setIsSetupComplete(true)} />
            </StreamTheme>
          ) : (
            <MeetingRoom />
          )}
        </div>
      </StreamCall>
    </div>
  )
}
export default MeetingPage;