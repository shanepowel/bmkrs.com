import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "bmk-press inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-[#0D122B] text-[#F6F4EE] hover:bg-[#161F4A]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-[#DCD7CA] bg-[#FCFBF8] text-[#0D122B] hover:border-[#0D122B] hover:bg-[#ECE8DD]/50",
        secondary:
          "bg-[#ECE8DD] text-[#0D122B] hover:bg-[#E1DDD0]",
        ghost: "hover:bg-[#ECE8DD] hover:text-[#0D122B]",
        link: "text-[#0D122B] underline-offset-4 hover:underline",
        coral:
          "bg-[#F85C70] text-[#0D122B] font-semibold hover:bg-[#E2495D]",
        navy:
          "bg-[#0D122B] text-[#F6F4EE] font-semibold hover:bg-[#161F4A]",
        outlineLight:
          "border border-[#F6F4EE]/28 bg-transparent text-[#F6F4EE] font-semibold hover:border-[#F6F4EE]/60 hover:bg-[#F6F4EE]/[0.06]",
        outlineDark:
          "border border-[#0D122B]/25 bg-transparent text-[#0D122B] font-semibold hover:border-[#0D122B] hover:bg-[#0D122B]/[0.04]",
        ghostLight:
          "bg-transparent text-[#F6F4EE] underline-offset-4 hover:underline",
        ghostDark:
          "bg-transparent text-[#0D122B] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-10 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-13 px-9 text-base",
        icon: "h-10 w-10",
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      fullWidth: false,
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, fullWidth, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
