import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const arc = [
  { n: "01", label: "Depth", body: "You feel the weight of the day." },
  { n: "02", label: "Desire", body: "You crave something more." },
  { n: "03", label: "Ignition", body: "A spark. A shift. A choice.", active: true },
  { n: "04", label: "Warmth", body: "You return to yourself." },
];

export default function EmotionalArc() {
  return (
    <section
      className="relative bg-ink py-20 md:py-24 border-t border-bone/10"
      aria-label="The emotional arc"
    >
      <Container>
        <p className="text-center font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">
          The Emotional Arc
        </p>

        <div className="mt-12 relative">
          {/* horizontal line */}
          <div className="absolute left-[10%] right-[10%] top-[38px] h-px bg-bone/10 hidden sm:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-[10%] right-[10%] top-[38px] h-px hidden sm:block origin-left"
            style={{ background: "linear-gradient(to right,#491111,#A31E22,#E53834,#A31E22)" }}
          />

          <ol className="grid grid-cols-2 sm:grid-cols-4 gap-y-12 gap-x-6 relative">
            {arc.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.12 }}
                className="flex flex-col items-center text-center"
              >
                <span
                  className={`font-mono text-xs ${s.active ? "text-ignite" : "text-mist/50"}`}
                >
                  {s.n}
                </span>
                <span
                  className={`mt-4 flex h-3 w-3 rounded-full ${s.active ? "bg-ignite animate-ignite-pulse ignite-glow" : "bg-bone/20"}`}
                  aria-hidden
                />
                <h3
                  className={`mt-5 font-serif text-2xl md:text-3xl tracking-wide uppercase ${s.active ? "text-ignite" : "text-bone"}`}
                >
                  {s.label}
                </h3>
                <p
                  className={`mt-2 max-w-[16ch] text-xs md:text-sm leading-relaxed ${s.active ? "text-ignite/80" : "text-mist/60"}`}
                >
                  {s.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
