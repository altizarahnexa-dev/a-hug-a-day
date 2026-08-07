import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flower2, Sun, Heart, Moon, Sunrise, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import candleSleep from "@/assets/candle-sleep.jpg";

type Option = {
  id: string;
  label: string;
  icon: typeof Flower2;
  candle: { name: string; blurb: string };
};

const options: Option[] = [
  { id: "sleep-bliss", label: "Sleep Bliss", icon: Moon, candle: { name: "Sleep Bliss", blurb: "A soft lavender blend created for deep, uninterrupted rest." } },
  { id: "focus", label: "Deep Focus", icon: Sun, candle: { name: "Deep Focus", blurb: "Clear your thoughts and stay present with every task." } },
  { id: "romance", label: "Romantic Serenity", icon: Heart, candle: { name: "Romantic Serenity", blurb: "Create an atmosphere of warmth and intimacy." } },
  { id: "good-mood", label: "Good Mood", icon: Flower2, candle: { name: "Good Mood", blurb: "Bright citrus and florals for lighter everyday moments." } },
  { id: "morning", label: "Slow Morning", icon: Sunrise, candle: { name: "Slow Morning", blurb: "Begin the day gently with calm energy." } },
];

export default function FragranceQuiz() {
  const [selected, setSelected] = useState<string>("sleep-bliss");
  const active = options.find((o) => o.id === selected) ?? options[0];

  return (
    <section
      id="quiz"
      className="relative bg-cosmos py-20 md:py-24 border-t border-bone/10"
      aria-label="Fragrance quiz"
    >
      <Container>
        <h2 className="text-center font-serif text-3xl md:text-4xl tracking-wide uppercase text-bone">
          What does your evening need today?
        </h2>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {options.map((o) => {
            const Icon = o.icon;
            const isActive = o.id === selected;
            return (
              <li key={o.id}>
                <button
                  onClick={() => setSelected(o.id)}
                  aria-pressed={isActive}
                  className={`group relative w-full h-full sm:min-h-[130px] flex flex-row sm:flex-col items-center justify-start sm:justify-center gap-3 px-5 py-4 sm:p-6 rounded-sm border transition-all duration-500 ${
                    isActive
                      ? "border-ignite bg-ignite/5 ignite-glow"
                      : "border-bone/10 bg-ink/40 hover:border-bone/30 hover:bg-ink/60"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 sm:h-6 sm:w-6 shrink-0 transition-colors duration-500 ${isActive ? "text-ignite" : "text-bone/70 group-hover:text-bone"}`}
                    aria-hidden
                  />
                  <span
                    className={`text-left sm:text-center font-sans text-[11px] uppercase tracking-widest leading-tight ${isActive ? "text-ignite" : "text-bone/80"}`}
                  >
                    {o.label}
                  </span>
                  {isActive && (
                    <span className="sm:hidden ml-auto h-1.5 w-1.5 rounded-full bg-ignite" aria-hidden />
                  )}
                </button>
              </li>
            );
          })}
        </ul>


        {/* Recommendation card */}
        <div className="mt-10 relative overflow-hidden rounded-sm border border-ignite/40 bg-ink/60 ignite-glow">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid md:grid-cols-2 items-center"
            >
              <div className="p-8 md:p-12">
                <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                  We recommend
                </p>
                <h3 className="mt-3 font-serif text-4xl md:text-5xl text-bone">
                  {active.candle.name}
                </h3>
                <p className="mt-4 max-w-md text-mist/70 leading-relaxed">
                  {active.candle.blurb}
                </p>
                <button className="mt-6 group inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-sanctuary text-ignite">
                  Explore this candle
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                </button>
              </div>
              <div className="relative h-64 md:h-72 lg:h-80">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,56,52,0.35),transparent_65%)]" />
                <img
                  src={candleSleep}
                  alt={active.candle.name}
                  width={1200}
                  height={1200}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-ink/40 md:to-ink/60" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
