import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap uppercase tracking-widest text-xs font-medium transition-all duration-500 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brass",
  {
    variants: {
      variant: {
        primary: "bg-brass text-ink hover:bg-bone px-8 py-4",
        ghost:
          "border border-bone/20 text-bone hover:border-brass hover:text-brass px-8 py-4 bg-transparent",
        link: "text-brass hover:text-bone underline-offset-4 hover:underline p-0",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, className }))} {...props} />
  ),
);
Button.displayName = "Button";
