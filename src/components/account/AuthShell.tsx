import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  altText,
  altLink,
  altHref,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  altText: string;
  altLink: string;
  altHref: string;
}) {
  return (
    <section className="relative min-h-[100dvh] bg-ink pt-32 pb-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_50%_0%,rgba(229,56,52,0.16),transparent_70%)]" />
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-md"
        >
          <div className="mb-8 text-center">
            <div className="mb-4 flex justify-center">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1 className="font-serif text-4xl text-bone md:text-5xl">{title}</h1>
            <p className="mt-3 font-serif italic text-mist/70">{subtitle}</p>
          </div>

          <div className="rounded-2xl border border-bone/10 bg-cosmos/30 p-6 sm:p-8 backdrop-blur-md">
            {children}
          </div>

          <p className="mt-8 text-center font-sans text-[12px] uppercase tracking-wider text-mist/60">
            {altText}{" "}
            <Link to={altHref} className="text-ignite hover:text-bone">
              {altLink}
            </Link>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
