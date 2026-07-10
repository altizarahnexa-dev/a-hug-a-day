import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { quizOptions, quizPrompt } from "@/data/quiz";
import { scentByMood } from "@/data/scents";
import { cn } from "@/lib/utils";

export default function FragranceQuiz() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = quizOptions.find((o) => o.id === selectedId) ?? null;
  const recommended = useMemo(
    () => (selected ? scentByMood(selected.mood) : null),
    [selected],
  );

  return (
    <section id="quiz" className="relative bg-cosmos py-32 md:py-44 border-t border-bone/10">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>The Quiz</Eyebrow>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] text-balance">
              {quizPrompt.split(" ").slice(0, 3).join(" ")}
              <br />
              <em className="text-ignite font-light">
                {quizPrompt.split(" ").slice(3).join(" ")}
              </em>
            </h2>
            <p className="mt-8 max-w-sm text-mist/60 leading-relaxed">
              Choose the register of the room. We'll offer a single candle — never a
              catalogue.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label={quizPrompt}>
              {quizOptions.map((opt, i) => {
                const isSelected = selectedId === opt.id;
                return (
                  <li key={opt.id}>
                    <button
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedId(opt.id)}
                      className={cn(
                        "group relative w-full text-left p-8 border transition-all duration-500 overflow-hidden",
                        "hover:bg-dark/40 hover:-translate-y-0.5",
                        isSelected
                          ? "border-ignite bg-dark/60 ignite-glow"
                          : "border-bone/15 bg-transparent",
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="quiz-halo"
                          className="pointer-events-none absolute inset-0 -z-10"
                          style={{
                            background:
                              "radial-gradient(circle at 20% 20%, rgba(229,56,52,0.18), transparent 60%)",
                          }}
                          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        />
                      )}
                      <span className="flex items-baseline justify-between">
                        <span
                          className={cn(
                            "font-serif text-3xl transition-colors duration-500",
                            isSelected ? "text-ignite" : "text-bone group-hover:text-bone",
                          )}
                        >
                          {opt.label}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-mist/40">
                          0{i + 1}
                        </span>
                      </span>
                      <span className="mt-2 block font-serif italic text-mist/60">
                        {opt.caption}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <AnimatePresence mode="wait">
              {recommended && (
                <motion.div
                  key={recommended.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 border border-bone/15 p-8 md:p-10 bg-dark/40 relative overflow-hidden"
                >
                  <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-ignite/10 blur-3xl" />
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                    We recommend
                  </p>
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-serif text-5xl md:text-6xl text-bone">
                      {recommended.name}
                    </h3>
                    <span className="font-mono text-xs text-mist/60">
                      ${(recommended.priceCents / 100).toFixed(0)} · {recommended.burnHours}h
                    </span>
                  </div>
                  <p className="mt-3 font-serif italic text-xl text-mist/70">
                    {recommended.tagline}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-sans text-[10px] uppercase tracking-widest text-mist/50">
                    <span>Top · {recommended.notes.top}</span>
                    <span>Heart · {recommended.notes.heart}</span>
                    <span>Base · {recommended.notes.base}</span>
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton variant="primary">Add to Sanctuary Bag</MagneticButton>
                    <MagneticButton
                      variant="quiet"
                      magnetic={false}
                      onClick={() => setSelectedId(null)}
                    >
                      Choose again
                    </MagneticButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
