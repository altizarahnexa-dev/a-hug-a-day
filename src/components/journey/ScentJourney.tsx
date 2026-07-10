import { motion } from "framer-motion";
import { Flower, Sun, Sprout, Heart, Sunrise } from "lucide-react";

const steps = [
  { icon: Flower, label: "Top Note", body: "Lavender, Chamomile" },
  { icon: Sun, label: "Heart Note", body: "Cedarwood, Jasmine" },
  { icon: Sprout, label: "Base Note", body: "Sandalwood, Musk" },
  { icon: Heart, label: "Emotion", body: "Peace, Comfort" },
  { icon: Sunrise, label: "Memory", body: "Childhood Sunday Mornings" },
];

export default function ScentJourney() {
  return (
    <div id="journey" className="h-full p-8 md:p-10">
      <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
        Scent Journey
      </p>

      <div className="mt-8 relative">
        <div className="absolute left-6 right-6 top-6 h-px bg-ignite/30 hidden sm:block" />
        <div className="absolute left-6 top-6 bottom-6 w-px bg-ignite/30 sm:hidden" />
        <ol className="grid grid-cols-1 sm:grid-cols-5 gap-4 sm:gap-2 relative">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                className="flex flex-row sm:flex-col items-center sm:text-center gap-3 sm:gap-0"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ignite/50 bg-ink/60"
                  aria-hidden
                >
                  <Icon className="h-5 w-5 text-ignite" />
                </span>
                <div className="flex flex-col sm:items-center sm:mt-3">
                  <span className="font-sans text-[9px] uppercase tracking-widest text-ignite">
                    {s.label}
                  </span>
                  <span className="sm:mt-1 text-[11px] leading-snug text-mist/70">
                    {s.body}
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>

    </div>
  );
}
