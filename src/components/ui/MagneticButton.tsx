import { forwardRef, useRef, type ButtonHTMLAttributes, type MouseEvent } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-3 whitespace-nowrap font-sans uppercase tracking-widest text-[11px] font-medium transition-[background,color,border,transform] duration-500 disabled:opacity-40 disabled:pointer-events-none select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-ignite text-bone hover:bg-morocco px-10 py-4 rounded-full ignite-glow",
        ghost:
          "border border-bone/25 text-bone hover:border-ignite hover:text-ignite px-10 py-4 rounded-full bg-transparent",
        quiet:
          "text-bone/80 hover:text-bone px-2 py-2 after:content-[''] after:absolute after:left-2 after:right-2 after:-bottom-0.5 after:h-px after:bg-ignite after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-500",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export interface MagneticButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  magnetic?: boolean;
}

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ className, variant, magnetic = true, onMouseMove, onMouseLeave, ...props }, ref) => {
    const innerRef = useRef<HTMLButtonElement | null>(null);

    const setRefs = (el: HTMLButtonElement | null) => {
      innerRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = el;
    };

    const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
      if (magnetic && innerRef.current) {
        const rect = innerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        innerRef.current.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
      }
      onMouseMove?.(e);
    };

    const handleLeave = (e: MouseEvent<HTMLButtonElement>) => {
      if (magnetic && innerRef.current) {
        innerRef.current.style.transform = "";
      }
      onMouseLeave?.(e);
    };

    return (
      <button
        ref={setRefs}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={cn(buttonVariants({ variant, className }))}
        {...props}
      />
    );
  },
);
MagneticButton.displayName = "MagneticButton";
