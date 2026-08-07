import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function EditorialQuote() {
  return (
    <section
      className="relative bg-ink py-20 md:py-28 border-t border-bone/10"
      aria-label="The essential ritual"
    >
      <Container className="max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex justify-center">
            <Eyebrow>The Essential Ritual</Eyebrow>
          </div>
          <h2 className="mt-6 font-serif text-3xl md:text-5xl leading-[1.1] text-bone">
            Luxury begins with attention.
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-serif italic text-mist/75 leading-relaxed md:text-lg">
            A candle cannot slow the world. It can slow a moment. We create objects that help you
            return to yourself, one ritual at a time.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
