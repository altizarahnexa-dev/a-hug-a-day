import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import logoUrl from "@/assets/enkindle-logo.png";

export default function ComingSoon() {
  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-ink text-bone">

      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-cosmos/40 to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(229,56,52,0.22),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(163,30,34,0.18),transparent_55%)]" />
      <div className="absolute inset-0 noise" />

      {/* Slow candle glow */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[70vmin] w-[70vmin] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(229,56,52,0.28), rgba(163,30,34,0.12) 45%, transparent 70%)",
        }}
        animate={{ opacity: [0.55, 0.85, 0.6], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 24 }).map((_, i) => {
          const left = (i * 37) % 100;
          const delay = (i % 8) * 0.9;
          const duration = 10 + (i % 5) * 2;
          const size = 2 + (i % 3);
          return (
            <motion.span
              key={i}
              className="absolute rounded-full bg-ignite/60"
              style={{
                left: `${left}%`,
                bottom: `-10px`,
                width: size,
                height: size,
                filter: "blur(1px)",
              }}
              animate={{ y: ["0vh", "-110vh"], opacity: [0, 0.7, 0] }}
              transition={{ duration, delay, repeat: Infinity, ease: "easeOut" }}
            />
          );
        })}
      </div>

      <div className="relative z-10 flex h-[100dvh] items-center">
        <Container className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex max-w-3xl flex-col items-center text-center"
          >
            <motion.img
              src={logoUrl}
              alt="ENKINDLE"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.05 }}
              className="mb-8 h-10 w-auto md:h-12 select-none"
              draggable={false}
            />

            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.32em" }}
              transition={{ duration: 1.4, delay: 0.2 }}
              className="font-sans text-[10px] uppercase text-ignite tracking-sanctuary"
            >
              Coming Soon
            </motion.span>


            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 font-serif font-light leading-[1.02] text-bone text-[clamp(2.25rem,7vw,5.25rem)]"
            >
              A New Ritual is Being Prepared.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-6 max-w-xl font-serif font-light text-bone/75 text-[clamp(1rem,2.2vw,1.25rem)]"
            >
              We're quietly preparing something beautiful. Our sanctuary will open soon.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.95 }}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
            >
              <Link to="/collection">
                <MagneticButton variant="primary">Explore Collection</MagneticButton>
              </Link>
              <Link to="/know_us">
                <MagneticButton variant="ghost">Know ENKINDLE</MagneticButton>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 1.3 }}
              className="mt-10 flex items-center gap-3 font-sans text-[10px] uppercase tracking-sanctuary text-bone/50"
            >
              <span className="h-px w-8 bg-bone/20" />
              Launching Soon
              <span className="h-px w-8 bg-bone/20" />
            </motion.div>

          </motion.div>
        </Container>
      </div>
    </section>
  );
}
