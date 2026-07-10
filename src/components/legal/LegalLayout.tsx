import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";

export function LegalLayout({
  kicker,
  title,
  updated,
  crumb,
  children,
}: {
  kicker: string;
  title: string;
  updated?: string;
  crumb: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero
        kicker={kicker}
        title={title}
        subtitle={updated ? `Last updated ${updated}` : undefined}
        crumbs={[{ label: "Home", to: "/" }, { label: crumb }]}
      />
      <section className="bg-ink pb-24">
        <Container>
          <article className="prose-sanctuary mx-auto max-w-3xl space-y-6 font-serif text-[17px] leading-[1.85] text-mist/85">
            {children}
          </article>
        </Container>
      </section>
    </>
  );
}

export function LH({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-10 font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
      {children}
    </h2>
  );
}

export function LT({ children }: { children: ReactNode }) {
  return <h3 className="mt-2 font-serif text-3xl text-bone">{children}</h3>;
}
