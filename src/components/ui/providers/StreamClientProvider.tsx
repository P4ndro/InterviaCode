"use client"

import { ReactNode, useEffect, useState } from "react"
import { StreamVideo, StreamVideoClient } from "@stream-io/video-react-sdk"
import { useUser } from "@clerk/nextjs"

import { getStreamToken } from "@/actions/stream.actions"
import { LoaderUI } from "@/components/LoaderUi"

const streamApiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY

const StreamVideoProvider = ({ children }: { children: ReactNode }) => {
  const [streamVideoClient, SetStreamVideoClient] = useState<StreamVideoClient>()

  const { user, isLoaded } = useUser()

  useEffect(() => {
    if (!isLoaded || !user || !streamApiKey) return

    const client = new StreamVideoClient({
      apiKey: streamApiKey,
      user: {
        id: user.id,
        name:
          [user.firstName, user.lastName].filter(Boolean).join(" ").trim() ||
          user.id,
        image: user.imageUrl ?? "",
      },
      tokenProvider: () => getStreamToken(),
    })

    SetStreamVideoClient(client)
  }, [isLoaded, user])

  if (!streamApiKey) {
    return <>{children}</>
  }

  if (!streamVideoClient) return <LoaderUI />

  return <StreamVideo client={streamVideoClient}>{children}</StreamVideo>
}

export default StreamVideoProvider