import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ className, children, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-sans text-[10px] uppercase tracking-sanctuary text-mist/70",
        className,
      )}
      {...props}
    >
      <span className="h-px w-8 bg-ignite" />
      {children}
    </span>
  );
}
