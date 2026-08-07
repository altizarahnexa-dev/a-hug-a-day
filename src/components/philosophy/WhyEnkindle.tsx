import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function WhyEnkindle() {
  return (
    <section className="relative bg-cosmos py-20 md:py-24 border-t border-bone/10" aria-label="Our philosophy">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-8 md:grid-cols-[38%_1fr] md:gap-14 items-start"
        >
          <div>
            <Eyebrow>Our Philosophy</Eyebrow>
            <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-[1.05] text-bone">
              Why ENKINDLE exists.
            </h2>
          </div>
          <div className="space-y-5 font-serif italic text-mist/75 leading-relaxed md:text-lg">
            <p>Modern life constantly asks for our attention.</p>
            <p>ENKINDLE exists to help you reclaim it.</p>
            <p>
              Every candle is designed as a quiet ritual that transforms ordinary rooms into spaces
              of calm, focus, and presence.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
