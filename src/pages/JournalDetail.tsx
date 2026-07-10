import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { journal } from "@/data/journal";
import candleJournal from "@/assets/journal-candle.jpg";

const body = [
  "We stopped adding scents to the line. The catalogue shrank. The rooms grew larger.",
  "It is easy to confuse abundance with generosity. We had one scent in the studio for a year before it made it to the shelf — and even then, we almost held it back.",
  "The perfumer's log is short this month. That is on purpose. The materials are asking us to wait, and we are trying to be the kind of house that listens.",
  "Nothing is more difficult in a studio than deciding not to do something. We keep discovering that this is the whole practice.",
];

export default function JournalDetail() {
  const { id } = useParams();
  const entry = journal.find((j) => j.id === id) ?? journal[0];
  const next = journal[(journal.findIndex((j) => j.id === entry.id) + 1) % journal.length];

  return (
    <>
      <section className="relative bg-ink pt-32 pb-10 md:pt-40">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_50%_0%,rgba(229,56,52,0.18),transparent_70%)]" />
        <Container className="relative">
          <Link to="/journal" className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-wider text-mist/70 hover:text-ignite">
            <ArrowLeft className="h-4 w-4" /> All Letters
          </Link>
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-10 max-w-3xl text-center"
          >
            <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
              {entry.kicker} · {entry.date}
            </p>
            <h1 className="mt-6 font-serif leading-[1.05] text-bone [font-size:clamp(2.5rem,7vw,4rem)]">
              {entry.title}
            </h1>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-mist/50">
              {entry.read} read
            </p>
          </motion.header>
        </Container>
      </section>

      <section className="bg-ink pb-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-bone/10">
              <img src={candleJournal} alt="" className="h-[380px] w-full object-cover" />
            </div>
            <article className="mt-12 space-y-6 font-serif text-lg leading-[1.85] text-mist/85 md:text-xl">
              <p className="first-letter:mr-3 first-letter:float-left first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-ignite">
                {entry.excerpt}
              </p>
              {body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </article>

            <div className="mt-16 flex items-center justify-between border-t border-bone/10 pt-6">
              <span className="font-mono text-[10px] uppercase tracking-widest text-mist/50">Next letter</span>
              <Link to={`/journal/${next.id}`} className="inline-flex items-center gap-2 font-serif text-xl text-bone hover:text-ignite">
                {next.title} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
