import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function SectionLabel({ className, children, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-[11px] uppercase tracking-widest text-brass",
        className,
      )}
      {...props}
    >
      <span className="h-px w-8 bg-brass/60" />
      {children}
    </span>
  );
}
