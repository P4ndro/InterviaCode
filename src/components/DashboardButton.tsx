"use client"

import Link from "next/link"
import { SparklesIcon } from "lucide-react"
import { buttonVariants } from "./ui/button"
import { cn } from "@/lib/utils"
import { useUserRole } from "../hooks/useUserRole"




const DashboardButton = () => {

    const {isCandidate,  isLoading}= useUserRole();
    if (isCandidate ||  isLoading  ) return null
    
    return <Link
        href="/dashboard"
        className={cn(
            buttonVariants({ size: "sm" }),
            "dashboard-button-red gap-2 font-medium"
        )}
    >
        <SparklesIcon className="size-4" />
        Dashboard
    </Link>
    
    
}

export default DashboardButton