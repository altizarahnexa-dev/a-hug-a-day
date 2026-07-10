import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const arc = [
  { label: "Depth", body: "You arrive from the day. The room lowers its voice.", color: "#491111" },
  { label: "Desire", body: "Something pulls at you. A softer register of wanting.", color: "#A31E22" },
  { label: "Ignition", body: "The wick catches. The room becomes a decision.", color: "#E53834", ignite: true },
  { label: "Warmth", body: "You stop performing. The evening begins again.", color: "#C9D3D3" },
];

export default function EmotionalArc() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 40%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={ref}
      className="relative bg-dark py-32 md:py-44 noise overflow-hidden"
      aria-label="The emotional arc"
    >
      <Container>
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow>The Arc</Eyebrow>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] text-balance text-bone">
              Four movements
              <br />
              <em className="text-mist/70 font-light">of an evening.</em>
            </h2>
            <p className="mt-8 max-w-sm text-mist/60 leading-relaxed">
              Every candle we make is written along the same quiet score. It begins in the
              room and ends inside you.
            </p>
          </div>

          <ol className="md:col-span-8 relative pl-8 md:pl-16">
            {/* Track */}
            <div className="absolute left-2 top-2 bottom-2 w-px bg-bone/10 md:left-6" />
            {/* Progress fill */}
            <motion.div
              className="absolute left-2 top-2 w-px origin-top md:left-6"
              style={{ height: reduce ? "100%" : height, background: "linear-gradient(to bottom,#491111,#A31E22,#E53834)" }}
            />

            {arc.map((step, i) => (
              <motion.li
                key={step.label}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative pb-16 last:pb-0"
              >
                <span
                  className={`absolute -left-8 top-2 flex h-4 w-4 items-center justify-center rounded-full md:-left-16 ${step.ignite ? "animate-ignite-pulse" : ""}`}
                  style={{
                    background: step.color,
                    boxShadow: step.ignite
                      ? "0 0 0 4px rgba(229,56,52,0.15), 0 0 24px rgba(229,56,52,0.6)"
                      : "0 0 0 4px rgba(100,100,100,0.08)",
                  }}
                  aria-hidden
                />
                <p className="font-mono text-[10px] uppercase tracking-widest text-mist/50">
                  0{i + 1}
                </p>
                <h3
                  className={`mt-2 font-serif text-4xl md:text-5xl ${step.ignite ? "text-ignite" : "text-bone"}`}
                >
                  {step.label}
                </h3>
                <p className="mt-3 max-w-md text-mist/70 leading-relaxed">{step.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
