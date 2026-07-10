import { motion } from "framer-motion";
import { Snowflake, Clock, Leaf, Feather, Hand } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const details = [
  { icon: Snowflake, label: "Frosted Glass", note: "Vessel by hand" },
  { icon: Clock, label: "50+ Hours", note: "Slow burn" },
  { icon: Leaf, label: "Soy Wax", note: "Coconut & apricot blend" },
  { icon: Feather, label: "Cotton Wick", note: "Untreated, lead-free" },
  { icon: Hand, label: "Hand Poured", note: "In Bangladesh" },
];

export default function PremiumDetails() {
  return (
    <section className="relative bg-cosmos py-24 md:py-32 border-t border-bone/10">
      <Container>
        <div className="mb-14 flex items-end justify-between flex-wrap gap-6">
          <div>
            <Eyebrow>The Object</Eyebrow>
            <h2 className="mt-6 font-serif text-3xl md:text-4xl text-bone max-w-lg">
              Every candle is made slowly, on purpose.
            </h2>
          </div>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-5 border-t border-bone/10">
          {details.map((d, i) => {
            const Icon = d.icon;
            return (
              <motion.li
                key={d.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group border-b border-r border-bone/10 last:border-r-0 md:last:border-r-0 p-8 md:p-10 flex flex-col gap-6 hover:bg-dark/40 transition-colors duration-500"
              >
                <Icon
                  className="h-6 w-6 text-mist/60 group-hover:text-ignite transition-colors duration-500"
                  aria-hidden
                />
                <div>
                  <p className="font-serif text-xl text-bone">{d.label}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-mist/40">
                    {d.note}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
