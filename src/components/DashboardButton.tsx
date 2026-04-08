"use client"

import Link from "next/link"
import { SparklesIcon } from "lucide-react"
import { buttonVariants } from "./ui/button"
import { cn } from "@/lib/utils"





const DashboardButton = () => {
    const isCandidate = false

    if (isCandidate) return null
    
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