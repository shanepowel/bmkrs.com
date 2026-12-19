import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#0D122B] text-[#F6F4EE]",
        secondary:
          "border-transparent bg-[#ECE8DD] text-[#0D122B]",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
        outline: "border-[#DCD7CA] text-[#0D122B]",
        spec:
          "rounded-full border-[#DCD7CA] bg-[#ECE8DD]/70 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.03em] text-[#3E4460]",
        specDark:
          "rounded-full border-[#F6F4EE]/16 bg-[#F6F4EE]/[0.06] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.03em] text-[#F6F4EE]/80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
