import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/SplitText";
import { scents } from "@/data/scents";

const stages = [
  { label: "Top Note", key: "top" as const, dot: "#491111" },
  { label: "Heart Note", key: "heart" as const, dot: "#A31E22" },
  { label: "Base Note", key: "base" as const, dot: "#E53834" },
];

export default function ScentJourney() {
  return (
    <section
      id="journey"
      className="relative bg-dark py-32 md:py-44 border-t border-bone/10 overflow-hidden"
    >
      <Container>
        <div className="mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="max-w-xl">
            <Eyebrow>The Journey</Eyebrow>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] text-balance">
              A scent is a room
              <br />
              <em className="text-mist/70 font-light">that changes shape.</em>
            </h2>
          </div>
          <p className="max-w-xs font-sans text-sm text-mist/60 leading-relaxed">
            Four candles. Each one written in five movements — from the first bright breath
            to the memory it leaves behind.
          </p>
        </div>

        <ul className="space-y-24">
          {scents.map((s, idx) => (
            <li key={s.id}>
              <Reveal>
                <article className="grid gap-10 md:grid-cols-12 md:gap-16 items-start">
                  <div className="md:col-span-4">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-mist/40">
                      N° 0{idx + 1}
                    </p>
                    <h3 className="mt-2 font-serif text-6xl md:text-7xl text-bone">
                      {s.name}
                    </h3>
                    <p className="mt-4 font-serif italic text-xl text-mist/70 max-w-xs">
                      {s.tagline}
                    </p>
                    <p className="mt-8 font-mono text-xs text-ignite">
                      ${(s.priceCents / 100).toFixed(0)} · {s.burnHours}h burn
                    </p>
                  </div>

                  <ol className="md:col-span-8 relative border-l border-bone/10 pl-8 md:pl-12 space-y-10">
                    {/* connecting gradient line */}
                    <motion.span
                      aria-hidden
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 top-0 bottom-0 w-px origin-top"
                      style={{
                        background:
                          "linear-gradient(to bottom, #491111 0%, #A31E22 45%, #E53834 100%)",
                      }}
                    />
                    {stages.map((stage) => (
                      <li key={stage.key} className="relative">
                        <span
                          className="absolute -left-[38px] md:-left-[54px] top-1.5 h-3 w-3 rounded-full"
                          style={{
                            background: stage.dot,
                            boxShadow: `0 0 0 4px rgba(11,28,28,1), 0 0 20px ${stage.dot}55`,
                          }}
                        />
                        <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/50">
                          {stage.label}
                        </p>
                        <p className="mt-1 font-serif text-2xl md:text-3xl text-bone">
                          {s.notes[stage.key]}
                        </p>
                      </li>
                    ))}
                    <li className="relative">
                      <span
                        className="absolute -left-[38px] md:-left-[54px] top-1.5 h-3 w-3 rounded-full bg-bone/60"
                        style={{ boxShadow: "0 0 0 4px rgba(11,28,28,1)" }}
                      />
                      <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/50">
                        Emotion
                      </p>
                      <p className="mt-1 font-serif italic text-2xl text-mist/80">
                        {s.emotion}
                      </p>
                    </li>
                    <li className="relative">
                      <span
                        className="absolute -left-[38px] md:-left-[54px] top-1.5 h-3 w-3 rounded-full bg-mist/60"
                        style={{ boxShadow: "0 0 0 4px rgba(11,28,28,1)" }}
                      />
                      <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/50">
                        Memory
                      </p>
                      <p className="mt-1 font-serif italic text-2xl text-mist/70">
                        {s.memory}
                      </p>
                    </li>
                  </ol>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
