import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { fadeUp, stagger } from "@/animations/variants";

const entries = [
  {
    date: "07.24",
    kicker: "Notes from the studio",
    title: "On buying fewer, better things.",
    read: "6 min",
  },
  {
    date: "06.24",
    kicker: "Perfumer's log",
    title: "Why we age our oud for eighteen months.",
    read: "4 min",
  },
  {
    date: "05.24",
    kicker: "Field notes",
    title: "A weekend without electricity in Vermont.",
    read: "9 min",
  },
];

export default function Journal() {
  return (
    <section id="journal" className="relative py-32 md:py-40 border-t border-bone/10">
      <Container>
        <div className="flex items-end justify-between gap-8 mb-16 flex-wrap">
          <div>
            <SectionLabel>The Journal</SectionLabel>
            <h2 className="mt-6 font-display text-4xl md:text-6xl leading-tight text-balance">
              Long-form writing
              <br />
              on slow things.
            </h2>
          </div>
          <a
            href="#"
            className="text-[11px] uppercase tracking-widest text-brass hover:text-bone transition-colors inline-flex items-center gap-2"
          >
            All entries <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="border-t border-bone/10"
        >
          {entries.map((e, i) => (
            <motion.li
              key={e.title}
              variants={fadeUp}
              custom={i}
              className="group border-b border-bone/10"
            >
              <a
                href="#"
                className="grid grid-cols-12 gap-6 items-baseline py-8 md:py-10 hover:pl-4 transition-all duration-500"
              >
                <span className="col-span-2 md:col-span-1 font-mono text-xs text-bone/40">
                  {e.date}
                </span>
                <span className="col-span-4 md:col-span-3 text-[11px] uppercase tracking-widest text-brass">
                  {e.kicker}
                </span>
                <span className="col-span-12 md:col-span-6 font-display text-2xl md:text-3xl text-bone group-hover:text-brass transition-colors">
                  {e.title}
                </span>
                <span className="col-span-6 md:col-span-2 md:text-right font-mono text-xs text-bone/40">
                  {e.read} →
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
