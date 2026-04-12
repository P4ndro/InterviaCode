"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"

import { cn } from "@/lib/utils"

type SwitchProps = {
  className?: string
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
}

function Switch({ className, checked, onCheckedChange, disabled }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      checked={checked}
      onCheckedChange={(next) => onCheckedChange?.(next)}
      disabled={disabled}
      className={cn(
        "group peer inline-flex h-7 w-11 shrink-0 cursor-pointer items-center rounded-full border border-transparent px-0.5 transition-colors outline-none",
        "bg-muted/80 data-checked:bg-primary",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block size-6 translate-x-0 rounded-full bg-background shadow-md ring-1 ring-black/5 transition-transform duration-200 ease-out",
          "group-data-checked:translate-x-[18px]",
          "dark:ring-white/10"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
