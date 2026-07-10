import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { quizQuestions, type Mood } from "@/data/quiz";
import { scents } from "@/data/scents";
import { formatPrice } from "@/utils/format";

export default function ScentQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Mood[]>([]);
  const isDone = step >= quizQuestions.length;

  const result = useMemo(() => {
    if (!isDone) return null;
    const counts = answers.reduce<Record<Mood, number>>(
      (acc, m) => ({ ...acc, [m]: (acc[m] ?? 0) + 1 }),
      { grounding: 0, quiet: 0, warm: 0, bright: 0 },
    );
    const [topMood] = (Object.entries(counts) as [Mood, number][]).sort(
      (a, b) => b[1] - a[1],
    )[0];
    return scents.find((s) => s.mood === topMood) ?? scents[0];
  }, [answers, isDone]);

  const reset = () => {
    setStep(0);
    setAnswers([]);
  };

  return (
    <section id="quiz" className="relative py-32 md:py-40 border-t border-bone/10">
      <Container className="max-w-4xl">
        <SectionLabel>The Scent Quiz</SectionLabel>
        <h2 className="mt-6 font-display text-4xl md:text-6xl leading-tight text-balance">
          Four questions.
          <br />
          <em className="text-brass font-light">One candle</em> for you.
        </h2>

        <div className="mt-16 min-h-[380px] relative">
          <AnimatePresence mode="wait">
            {!isDone && (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-widest text-bone/40 mb-8">
                  <span className="font-mono">
                    {String(step + 1).padStart(2, "0")} / {String(quizQuestions.length).padStart(2, "0")}
                  </span>
                  <div className="flex-1 h-px bg-bone/10 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-brass"
                      initial={{ width: 0 }}
                      animate={{ width: `${((step + 1) / quizQuestions.length) * 100}%` }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>

                <p className="font-display text-3xl md:text-4xl mb-10 text-bone">
                  {quizQuestions[step].prompt}
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  {quizQuestions[step].options.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => {
                        setAnswers((a) => [...a, opt.mood]);
                        setStep((s) => s + 1);
                      }}
                      className="group text-left p-6 border border-bone/10 hover:border-brass hover:bg-ember/60 transition-all duration-500"
                    >
                      <span className="font-display text-xl text-bone group-hover:text-brass transition-colors">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {isDone && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="border border-brass/40 p-10 md:p-14 bg-ember/40"
              >
                <span className="text-[11px] uppercase tracking-widest text-brass">
                  Your signature
                </span>
                <h3 className="mt-4 font-display text-6xl md:text-7xl text-bone">
                  {result.name}
                </h3>
                <p className="mt-4 font-display italic text-xl text-bone/70">
                  {result.tagline}
                </p>
                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[11px] uppercase tracking-widest text-bone/60">
                  {result.notes.map((n) => (
                    <span key={n}>· {n}</span>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <span className="font-mono text-sm text-brass">
                    {formatPrice(result.priceCents)} · {result.burnHours}h burn
                  </span>
                  <Button variant="primary">Add to ritual</Button>
                  <Button variant="link" onClick={reset}>
                    Take again
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
