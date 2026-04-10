import { useQuery } from "convex/react"
import { useUser } from "@clerk/nextjs"

import { api } from "../../convex/_generated/api"

export const useUserRole = () => {
  const { user, isLoaded } = useUser()
  const clerkId = user?.id

  const userData = useQuery(
    api.users.getUserByClerkId,
    clerkId ? { clerkId } : "skip"
  )

  const isLoading = !isLoaded || (Boolean(clerkId) && userData === undefined)
  const userRole = userData?.role

  return {
    isLoading,
    userRole,
    isInterviewer: userRole === "interviewer",
    isCandidate: userRole === "candidate",
  }
}
