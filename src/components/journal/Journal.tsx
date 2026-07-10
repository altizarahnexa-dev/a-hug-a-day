import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { journal } from "@/data/journal";

function Cover({ delay = 0 }: { delay?: number }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-dark">
      <div
        className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        style={{
          background:
            "radial-gradient(ellipse at 30% 30%, rgba(229,56,52,0.35), transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(73,17,17,0.9), rgba(11,28,28,1) 70%)",
          animationDelay: `${delay}s`,
        }}
      />
      <div className="absolute inset-0 noise" />
    </div>
  );
}

export default function Journal() {
  const [featured, ...rest] = journal;

  return (
    <section
      id="journal"
      className="relative bg-cosmos py-32 md:py-44 border-t border-bone/10"
    >
      <Container>
        <div className="mb-16 flex items-end justify-between gap-6 flex-wrap">
          <div>
            <Eyebrow>The Journal</Eyebrow>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] text-balance">
              Long-form writing
              <br />
              <em className="text-mist/70 font-light">on slow things.</em>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-sanctuary text-ignite hover:text-bone transition-colors"
          >
            All entries <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="group block"
          >
            <div className="aspect-[4/5] mb-6 overflow-hidden">
              <Cover />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-mist/40">
              {featured.date} · {featured.kicker}
            </p>
            <h3 className="mt-3 font-serif text-4xl md:text-5xl text-bone group-hover:text-ignite transition-colors duration-500">
              {featured.title}
            </h3>
            <p className="mt-4 max-w-lg text-mist/60 leading-relaxed">{featured.excerpt}</p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-mist/40">
              {featured.read} read →
            </p>
          </motion.a>

          <div className="grid gap-8">
            {rest.map((e, i) => (
              <motion.a
                key={e.id}
                href="#"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.9,
                  delay: 0.15 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid grid-cols-12 gap-6 items-start"
              >
                <div className="col-span-5 aspect-[4/5] overflow-hidden">
                  <Cover delay={i * 0.2} />
                </div>
                <div className="col-span-7">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-mist/40">
                    {e.date} · {e.kicker}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl md:text-3xl text-bone group-hover:text-ignite transition-colors duration-500">
                    {e.title}
                  </h3>
                  <p className="mt-3 text-mist/60 leading-relaxed">{e.excerpt}</p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-mist/40">
                    {e.read} read →
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
