import { type ReactNode } from "react";

export function Panel({
  title,
  eyebrow,
  action,
  children,
}: {
  title?: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/25 to-ink/60 p-6 sm:p-8 md:p-10">
      {(title || eyebrow || action) && (
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            {eyebrow && (
              <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-2 font-serif text-3xl text-bone md:text-4xl">{title}</h2>
            )}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
