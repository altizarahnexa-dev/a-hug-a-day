import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import heroImg from "@/assets/hero-match.jpg";

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      className="relative min-h-[100dvh] w-full overflow-hidden bg-ink"
      aria-label="ENKINDLE — A daily return to yourself."
    >
      {/* Background photograph */}
      <img
        src={heroImg}
        alt=""
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover object-center scale-105"
        {...({ fetchpriority: "high" } as { fetchpriority: string })}
      />
      {/* Cinematic gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_45%,rgba(229,56,52,0.18),transparent_55%)]" />
      <div className="absolute inset-0 noise" />

      <div className="relative z-10 flex min-h-[100dvh] flex-col">
        <Container className="flex flex-1 flex-col justify-center pt-32 pb-24">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-light leading-[0.9] tracking-tight text-bone text-[16vw] md:text-[9rem] lg:text-[11rem]"
          >
            ENKINDLE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-6 max-w-md font-serif font-light text-2xl md:text-3xl text-bone/85"
          >
            A daily return to yourself.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton variant="primary" onClick={() => scrollTo("quiz")}>
              Begin Your Ritual
            </MagneticButton>
          </motion.div>
        </Container>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="border-t border-bone/10 py-5"
        >
          <Container className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-mist/50">
            <span>N° 04 — Sanctuary Edition</span>
            <span className="hidden md:inline">Scroll · slowly</span>
            <span>Hand-poured · 50h burn</span>
          </Container>
        </motion.div>
      </div>
    </section>
  );
}
