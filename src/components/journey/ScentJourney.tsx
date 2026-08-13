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
    <div id="journey" className="h-full p-8 md:p-10 flex flex-col justify-center">
      <p className="font-sans text-[9px] uppercase tracking-[0.3em] text-ignite text-center mb-10">
        Scent Journey
      </p>

      <div className="relative max-w-4xl mx-auto w-full">
        {/* Horizontal Line for Desktop */}
        <div className="absolute left-[10%] right-[10%] top-6 h-px bg-ignite/20 hidden sm:block" />
        
        <ol className="grid grid-cols-1 sm:grid-cols-5 gap-8 sm:gap-2 relative">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.li
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                className="flex flex-col items-center text-center group"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ignite/30 bg-ink/40 group-hover:border-ignite/60 transition-colors duration-500"
                  aria-hidden
                >
                  <Icon className="h-4 w-4 text-ignite/80" />
                </span>
                <div className="flex flex-col items-center mt-4">
                  <span className="font-sans text-[8px] uppercase tracking-[0.2em] text-ignite/60 mb-1">
                    {s.label}
                  </span>
                  <span className="text-[10px] leading-relaxed text-mist/60 max-w-[100px]">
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
