import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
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
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <Eyebrow>The House</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-serif font-light leading-[0.9] tracking-tight text-bone text-[16vw] md:text-[9rem] lg:text-[11rem]"
          >
            '''Do not make any visual modifications. The phrases I write are commands to understand what I want, not to be written down. Understand their content well, then execute what is required.'''
                                        
                                            
                                            hlw
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-6 max-w-md font-serif font-light text-2xl md:text-3xl text-bone/85"
          >
            A daily return to yourself.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-4 max-w-lg text-sm md:text-base text-mist/70 leading-relaxed"
          >
            Hand-poured candles and home rituals created to bring quiet, warmth, and presence into
            everyday life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton variant="primary" onClick={() => scrollTo("quiz")}>
              Enter Your Ritual
            </MagneticButton>
            <Link to="/collection">
              <MagneticButton variant="ghost">Explore Collection</MagneticButton>
            </Link>
          </motion.div>
        </Container>

      </div>
    </section>
  );
}
