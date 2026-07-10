import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SplitText } from "@/components/ui/SplitText";
import EmberField from "./EmberField";
import Flame from "./Flame";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const flameY = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] w-full overflow-hidden bg-cosmos noise"
      aria-label="ENKINDLE — A daily return to yourself."
    >
      {/* Ambient WebGL layer */}
      <EmberField />

      {/* Vignette + gradient wash */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(229,56,52,0.08),transparent_60%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-dark/80" />

      {/* Distant flame silhouette right side */}
      <motion.div
        style={{ y: flameY }}
        className="pointer-events-none absolute right-[6%] top-[18%] hidden md:block"
      >
        <Flame size="lg" />
      </motion.div>

      <motion.div style={{ y, opacity }} className="relative z-10 flex min-h-[100dvh] flex-col">
        <Container className="flex flex-1 flex-col justify-end pb-24 pt-40 md:pb-32 md:pt-44">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 flex items-center gap-4 font-sans text-[10px] uppercase tracking-sanctuary text-mist/70"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ignite-pulse rounded-full bg-ignite opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ignite" />
            </span>
            Vol. 04 &nbsp;·&nbsp; Hand-poured in small batches
          </motion.p>

          <h1 className="font-serif font-light leading-[0.9] tracking-tight text-balance">
            <span className="block text-[19vw] md:text-[13vw] lg:text-[11.5rem] xl:text-[13rem]">
              <SplitText delay={0.35}>ENKINDLE</SplitText>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 max-w-md font-serif text-2xl italic font-light leading-snug text-bone/80 md:text-3xl"
          >
            A daily return to yourself.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 flex flex-wrap items-center gap-5"
          >
            <MagneticButton variant="primary" onClick={() => scrollTo("quiz")}>
              Begin Your Ritual
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={() => scrollTo("journey")}>
              Explore Collection
            </MagneticButton>
          </motion.div>
        </Container>

        {/* Bottom meta strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="border-t border-bone/10 py-6"
        >
          <Container className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-mist/50">
            <span>N° 01 — Hush</span>
            <span className="hidden md:inline">Scroll · slowly</span>
            <span>50h burn · Soy wax</span>
          </Container>
        </motion.div>
      </motion.div>
    </section>
  );
}
