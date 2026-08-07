import { motion } from "framer-motion";
import { Hand, Leaf, Home, Flame } from "lucide-react";
import { Container } from "@/components/ui/Container";

const values = [
  { icon: Hand, title: "Hand-Poured", body: "Crafted by hand in small batches." },
  { icon: Leaf, title: "Clean Ingredients", body: "Premium wax and carefully selected fragrance oils." },
  { icon: Home, title: "Small Studio", body: "Made with patience instead of mass production." },
  { icon: Flame, title: "Daily Ritual", body: "Created to become part of your everyday life." },
];

export default function OurValues() {
  return (
    <section className="relative bg-ink py-16 md:py-20 border-t border-bone/10" aria-label="Our values">
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.li
                key={v.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className="rounded-sm border border-bone/10 bg-cosmos/40 p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ignite/40 bg-ink/60">
                  <Icon className="h-5 w-5 text-ignite" aria-hidden />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-bone">{v.title}</h3>
                <p className="mt-2 text-sm text-mist/70 leading-relaxed">{v.body}</p>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
