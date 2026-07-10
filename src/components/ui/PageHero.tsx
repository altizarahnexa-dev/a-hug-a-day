import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export type Crumb = { label: string; to?: string };

export function PageHero({
  kicker,
  title,
  subtitle,
  crumbs,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative bg-ink pt-32 pb-10 md:pt-40 md:pb-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_50%_0%,rgba(229,56,52,0.18),transparent_70%)]" />
      <Container className="relative">
        {crumbs && crumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-mist/50"
          >
            {crumbs.map((c, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {c.to ? (
                  <Link to={c.to} className="hover:text-ignite transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-mist/70">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3 text-mist/30" />}
              </span>
            ))}
          </nav>
        )}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          {kicker && (
            <div className="mb-4 flex justify-center">
              <Eyebrow>{kicker}</Eyebrow>
            </div>
          )}
          <h1 className="font-serif text-bone tracking-tight leading-[1.05] [font-size:clamp(2.5rem,7vw,4rem)] md:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 font-serif italic text-mist/70 leading-relaxed [font-size:clamp(1rem,3.5vw,1.15rem)]">
              {subtitle}
            </p>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
