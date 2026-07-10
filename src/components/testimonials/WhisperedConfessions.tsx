import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { confessions } from "@/data/testimonials";

export default function WhisperedConfessions() {
  return (
    <section className="relative bg-dark py-32 md:py-44 border-t border-bone/10 overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(163,30,34,0.18), transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(229,56,52,0.1), transparent 55%)",
        }}
      />
      <Container className="relative">
        <div className="mb-16 max-w-xl">
          <Eyebrow>Whispered Confessions</Eyebrow>
          <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] text-balance">
            What people quietly
            <br />
            <em className="text-mist/70 font-light">tell us later.</em>
          </h2>
        </div>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {confessions.map((c, i) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              animate={{ y: [0, -6, 0] }}
              // eslint-disable-next-line react/jsx-props-no-multi-spaces
              style={{ animationDelay: `${i * 0.3}s` }}
              className="glass border border-bone/10 p-8 rounded-sm relative"
            >
              <span className="absolute -top-3 left-6 font-serif text-4xl text-ignite/70 leading-none">
                &ldquo;
              </span>
              <p className="font-serif italic text-lg leading-relaxed text-bone/90">
                {c.quote}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-6 bg-ignite" />
                <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">
                  {c.by} · {c.place}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
