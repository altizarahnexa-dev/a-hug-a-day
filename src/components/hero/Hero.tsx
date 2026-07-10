import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { fadeUp, stagger } from "@/animations/variants";
import EmberCanvas from "./EmberCanvas";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pb-20 pt-40 overflow-hidden grain">
      <EmberCanvas />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-ember/40 via-ink to-ink" />

      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-10">
            <span className="h-px w-12 bg-brass" />
            <span className="text-[11px] uppercase tracking-widest text-brass">
              Vol. 01 — Hand-poured in small batches
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display text-6xl md:text-8xl lg:text-[9rem] leading-[0.95] tracking-tight text-balance"
          >
            Slow-burning
            <br />
            <em className="text-brass font-light">rituals</em> for
            <br />
            long evenings.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-10 max-w-lg text-base md:text-lg text-bone/60 leading-relaxed"
          >
            Ember Atelier makes four candles. Each one is a room, an hour, a small
            argument for slowing down. Take the scent quiz to find yours.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-12 flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              onClick={() =>
                document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Find your scent
            </Button>
            <Button
              variant="ghost"
              onClick={() =>
                document.getElementById("scents")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              The four candles
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-24 flex items-center gap-3 text-[10px] uppercase tracking-widest text-bone/40"
        >
          <ArrowDown className="h-3 w-3 animate-bounce" />
          Scroll
        </motion.div>
      </Container>
    </section>
  );
}
