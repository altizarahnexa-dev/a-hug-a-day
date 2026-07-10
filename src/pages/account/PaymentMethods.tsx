import { CreditCard, Plus, Trash2, Star } from "lucide-react";
import { Panel } from "@/components/ui/Panel";

const cards = [
  { id: 1, brand: "Visa", last: "4242", exp: "08 / 28", primary: true },
  { id: 2, brand: "bKash", last: "0921", exp: "—", primary: false },
];

export default function PaymentMethods() {
  return (
    <Panel
      eyebrow="Kept encrypted"
      title="Payment Methods"
      action={
        <button className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-morocco px-6 font-sans text-[11px] uppercase tracking-wider text-bone hover:bg-ignite transition-all duration-500 hover:shadow-[0_0_28px_rgba(229,56,52,0.5)]">
          <Plus className="h-4 w-4" /> Add method
        </button>
      }
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {cards.map((c) => (
          <li
            key={c.id}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-bone/10 bg-gradient-to-br from-cosmos to-ink p-6 shadow-[inset_0_0_40px_rgba(229,56,52,0.08)]"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-morocco/25 blur-3xl" />
            {c.primary && (
              <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-ignite/40 bg-morocco/25 px-3 py-1 font-sans text-[10px] uppercase tracking-widest text-bone">
                <Star className="h-3 w-3" /> Default
              </span>
            )}
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-ignite" />
              <span className="font-serif text-2xl text-bone">{c.brand}</span>
            </div>
            <div className="mt-8">
              <p className="font-mono text-lg tracking-[0.4em] text-bone">•••• {c.last}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-mist/60">Exp {c.exp}</p>
            </div>
            <div className="mt-5">
              <button className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider text-mist/60 hover:text-ignite">
                <Trash2 className="h-3 w-3" /> Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
