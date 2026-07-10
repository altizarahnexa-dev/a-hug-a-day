import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { Panel } from "@/components/ui/Panel";
import candleHero from "@/assets/hero-match.jpg";
import candleJournal from "@/assets/journal-candle.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";
import candleSleep from "@/assets/candle-sleep.jpg";

const saved = [
  { id: "noir", name: "Noir Cuir", tag: "For the Bold Return", image: candleHero, price: "BDT 2,800" },
  { id: "oud", name: "Oud Silence", tag: "For the Deep Return", image: candleTestimonial, price: "BDT 2,800" },
  { id: "rose", name: "Rose Noir", tag: "For the Romantic Return", image: candleJournal, price: "BDT 3,200" },
  { id: "santal", name: "Santal Smoke", tag: "For the Grounded Return", image: candleSleep, price: "BDT 2,800" },
];

export default function SavedRituals() {
  return (
    <Panel eyebrow="Kept quietly" title="Saved Rituals">
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {saved.map((s) => (
          <li
            key={s.id}
            className="group relative overflow-hidden rounded-2xl border border-bone/10 bg-cosmos/25 transition-all duration-500 hover:-translate-y-1 hover:border-ignite/40 hover:shadow-[0_20px_60px_-20px_rgba(229,56,52,0.45)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={s.image} alt={s.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <button
                aria-label="Remove"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-bone/20 bg-ink/60 text-ignite backdrop-blur hover:bg-morocco hover:text-bone"
              >
                <Heart className="h-4 w-4 fill-current" />
              </button>
            </div>
            <div className="p-5">
              <h3 className="font-serif text-2xl text-bone">{s.name}</h3>
              <p className="mt-1 font-sans text-[11px] uppercase tracking-wider text-mist/60">{s.tag}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-serif text-bone tabular-nums">{s.price}</span>
                <Link
                  to={`/product/${s.id}`}
                  className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider text-ignite hover:text-bone"
                >
                  Open ritual <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
