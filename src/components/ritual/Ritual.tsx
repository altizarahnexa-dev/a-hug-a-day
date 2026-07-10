import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { fadeUp, stagger } from "@/animations/variants";

const steps = [
  { n: "01", title: "Trim", body: "Cut the wick to 5mm before each burn. It's the single act that matters most." },
  { n: "02", title: "Light", body: "First burn: three hours, until the pool reaches the vessel's edge. Never less." },
  { n: "03", title: "Rest", body: "Let it cool fully between sittings. Wax remembers where it last was." },
];

export default function Ritual() {
  return (
    <section id="ritual" className="relative py-32 md:py-40 border-t border-bone/10 bg-ember/30">
      <Container>
        <div className="max-w-2xl mb-20">
          <SectionLabel>The Ritual</SectionLabel>
          <h2 className="mt-6 font-display text-4xl md:text-6xl leading-tight text-balance">
            A candle is not a product.
            <br />
            <em className="text-brass font-light">It is a practice.</em>
          </h2>
        </div>

        <motion.ol
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-16 md:grid-cols-3"
        >
          {steps.map((s, i) => (
            <motion.li key={s.n} variants={fadeUp} custom={i} className="relative">
              <span className="font-mono text-[11px] tracking-widest text-brass">{s.n}</span>
              <h3 className="mt-4 font-display text-4xl text-bone">{s.title}</h3>
              <p className="mt-4 text-bone/60 leading-relaxed max-w-xs">{s.body}</p>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
}
