import { motion } from "framer-motion";
import { Snowflake, Clock, Leaf, Feather, Hand } from "lucide-react";

const details = [
  { icon: Snowflake, label: "Frosted", sub: "Glass" },
  { icon: Clock, label: "50+ Hrs", sub: "Burn Time" },
  { icon: Leaf, label: "Natural", sub: "Soy Wax" },
  { icon: Feather, label: "Cotton", sub: "Wick" },
  { icon: Hand, label: "Hand-Poured", sub: "in Bangladesh" },
];

export default function PremiumDetails() {
  return (
    <div className="h-full p-8 md:p-10">
      <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/70">
        Premium Details
      </p>

      <div className="mt-8 relative">
        <div className="absolute left-6 right-6 top-6 h-px bg-ignite/20 hidden sm:block" />
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-3 gap-y-6 relative">
          {details.map((d, i) => {
            const Icon = d.icon;
            return (
              <motion.li
                key={d.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.08 * i }}
                className="flex min-w-0 flex-col items-center text-center"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ignite/40 bg-ink/60">
                  <Icon className="h-5 w-5 text-ignite" />
                </span>
                <span className="mt-3 block w-full font-sans text-[10px] uppercase tracking-widest text-bone leading-tight break-words hyphens-auto">
                  {d.label}
                </span>
                <span className="mt-1 block w-full font-sans text-[9px] uppercase tracking-widest text-mist/60 leading-tight break-words hyphens-auto">
                  {d.sub}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
