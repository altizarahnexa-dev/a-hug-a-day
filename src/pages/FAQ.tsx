import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";

const groups = [
  {
    label: "Shipping",
    items: [
      { q: "How long does shipping take?", a: "Standard delivery in Bangladesh is 3–5 days. Express is 1–2 days. International delivery is 7–14 days." },
      { q: "Do you ship internationally?", a: "Yes — to most countries. Duties and taxes are calculated at checkout where possible." },
      { q: "Is there free shipping?", a: "Orders above BDT 5,000 ship free within Bangladesh." },
    ],
  },
  {
    label: "Returns",
    items: [
      { q: "What is your return window?", a: "Unlit candles may be returned within 14 days of delivery in original condition." },
      { q: "Can I return a lit candle?", a: "If a candle fails you — a poor throw, an uneven burn — write to us. We will replace it." },
    ],
  },
  {
    label: "Products",
    items: [
      { q: "How long does one candle burn?", a: "Between 50 and 60 hours, depending on the ritual and how you tend the wick." },
      { q: "What is the wax made of?", a: "A blend of natural soy wax and coconut wax, with a pure cotton wick." },
    ],
  },
  {
    label: "Care",
    items: [
      { q: "How do I care for my candle?", a: "Trim the wick to 5mm before each burn. First burn at least 2 hours. Never leave unattended." },
    ],
  },
];

export default function FAQ() {
  return (
    <>
      <PageHero
        kicker="Answers"
        title="Frequently Asked"
        subtitle="The quiet answers to the common questions."
        crumbs={[{ label: "Home", to: "/" }, { label: "FAQ" }]}
      />
      <section className="bg-ink pb-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-12">
            {groups.map((g) => (
              <section key={g.label}>
                <p className="mb-6 font-sans text-[10px] uppercase tracking-sanctuary text-ignite">{g.label}</p>
                <div className="divide-y divide-bone/10 overflow-hidden rounded-2xl border border-bone/10 bg-cosmos/20">
                  {g.items.map((item) => (
                    <FaqItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

function FaqItem({ q, a }: { q: string; a: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-ink/40"
      >
        <span className="font-serif text-xl text-bone">{q}</span>
        {open ? <Minus className="h-4 w-4 text-ignite" /> : <Plus className="h-4 w-4 text-mist/70" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 font-serif italic text-mist/75 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
