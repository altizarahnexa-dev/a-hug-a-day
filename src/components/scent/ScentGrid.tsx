import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { scents } from "@/data/scents";
import { formatPrice } from "@/utils/format";
import { fadeUp, stagger } from "@/animations/variants";

export default function ScentGrid() {
  return (
    <section id="scents" className="relative py-32 md:py-40 border-t border-bone/10">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <SectionLabel>The Four</SectionLabel>
            <h2 className="mt-6 font-display text-4xl md:text-6xl leading-tight max-w-2xl text-balance">
              We only make what we would burn ourselves.
            </h2>
          </div>
          <p className="text-sm text-bone/50 max-w-xs">
            Coconut & apricot wax. Cotton wick. Poured in Portland, Maine — 40 at a time.
          </p>
        </div>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-bone/10"
        >
          {scents.map((s, i) => (
            <motion.li
              key={s.id}
              variants={fadeUp}
              custom={i}
              className="group relative border-b border-r border-bone/10 last:border-r-0 p-8 aspect-[3/4] flex flex-col justify-between hover:bg-ember/40 transition-colors duration-700"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-widest text-bone/40">
                  N° 0{i + 1}
                </span>
                <span className="font-mono text-[11px] tracking-widest text-brass">
                  {formatPrice(s.priceCents)}
                </span>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="relative w-24 h-32 border border-brass/30 group-hover:border-brass transition-colors duration-700">
                  <motion.div
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-1 h-4 bg-brass rounded-full"
                    animate={{ opacity: [0.4, 1, 0.5], scaleY: [1, 1.4, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.3 }}
                    style={{ transformOrigin: "bottom" }}
                  />
                </div>
              </div>

              <div>
                <h3 className="font-display text-3xl text-bone group-hover:text-brass transition-colors">
                  {s.name}
                </h3>
                <p className="mt-1 font-display italic text-sm text-bone/60">{s.tagline}</p>
                <p className="mt-4 text-[10px] uppercase tracking-widest text-bone/40">
                  {s.notes.join(" · ")}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
