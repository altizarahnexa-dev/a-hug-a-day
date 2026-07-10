import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight, Tag, Truck, ShieldCheck, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { useCart } from "@/context/CartContext";
import { priceBDT } from "@/lib/format";
import candleHero from "@/assets/hero-match.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";

const SHIPPING = 150;

export default function Bag() {
  const { items, subtotal, setQty, remove, add } = useCart();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const discount = applied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount + (items.length ? SHIPPING : 0));

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "ENKINDLE10") setApplied(true);
  };

  return (
    <>
      <PageHero
        kicker="Your Ritual"
        title="Your Sanctuary Bag"
        subtitle="A quiet pause between longing and lighting."
        crumbs={[{ label: "Home", to: "/" }, { label: "Bag" }]}
      />

      <section className="bg-ink pb-28">
        <Container>
          {items.length === 0 ? (
            <EmptyBag onSeed={() =>
              add({
                id: "noir",
                name: "Noir Cuir",
                fragrance: "Leather · Smoke · Amber",
                priceBDT: 2800,
                image: candleHero,
              })
            } />
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
              {/* Items */}
              <div className="min-w-0">
                <ul className="divide-y divide-bone/10 rounded-2xl border border-bone/10 bg-cosmos/20">
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6"
                    >
                      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-bone/10 bg-ink sm:h-24 sm:w-24">
                        <img
                          src={item.image || candleTestimonial}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">
                          Ritual
                        </p>
                        <h3 className="mt-1 font-serif text-2xl text-bone">{item.name}</h3>
                        <p className="mt-1 font-sans text-[12px] text-mist/70">{item.fragrance}</p>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
                        <div className="flex h-11 items-center gap-4 rounded-full border border-bone/15 bg-ink/40 px-2 backdrop-blur-md">
                          <button
                            aria-label="Decrease"
                            onClick={() => setQty(item.id, item.qty - 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-mist/80 hover:text-ignite"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[1.25rem] text-center font-serif text-base text-bone tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            aria-label="Increase"
                            onClick={() => setQty(item.id, item.qty + 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-mist/80 hover:text-ignite"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="font-serif text-xl text-bone tabular-nums">
                          {priceBDT(item.priceBDT * item.qty)}
                        </p>
                        <button
                          onClick={() => remove(item.id)}
                          className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-wider text-mist/50 hover:text-ignite"
                        >
                          <Trash2 className="h-3 w-3" />
                          Remove
                        </button>
                      </div>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to="/collection"
                    className="font-sans text-[11px] uppercase tracking-sanctuary text-mist/70 hover:text-ignite"
                  >
                    ← Continue exploring
                  </Link>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-mist/50">
                    Estimated delivery · 3–5 days
                  </p>
                </div>

                <TrustRow />
              </div>

              {/* Summary */}
              <aside className="lg:sticky lg:top-28 lg:self-start">
                {/* Mobile collapsible header */}
                <button
                  onClick={() => setSummaryOpen((o) => !o)}
                  className="mb-3 flex w-full items-center justify-between rounded-2xl border border-bone/10 bg-cosmos/30 px-5 py-4 lg:hidden"
                >
                  <span className="font-sans text-[11px] uppercase tracking-sanctuary text-mist/70">
                    Order Summary
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-serif text-lg text-bone tabular-nums">
                      {priceBDT(total)}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-mist/60 transition-transform ${summaryOpen ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>
                <div className={`${summaryOpen ? "block" : "hidden"} lg:block`}>
                  <Summary
                    subtotal={subtotal}
                    shipping={SHIPPING}
                    discount={discount}
                    total={total}
                    coupon={coupon}
                    setCoupon={setCoupon}
                    apply={applyCoupon}
                    applied={applied}
                  />
                </div>
              </aside>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}

function EmptyBag({ onSeed }: { onSeed: () => void }) {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-bone/10 bg-cosmos/25 p-10 text-center">
      <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">Unlit</p>
      <h2 className="mt-4 font-serif text-4xl text-bone">Your sanctuary is quiet.</h2>
      <p className="mt-4 font-serif italic text-mist/70">
        Choose an atmosphere. Begin the ritual.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/collection"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-morocco px-8 font-sans text-[11px] uppercase tracking-wider text-bone hover:bg-ignite transition-all duration-500 hover:shadow-[0_0_30px_rgba(229,56,52,0.5)]"
        >
          Enter the Collection <ArrowRight className="h-4 w-4" />
        </Link>
        <button
          onClick={onSeed}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-bone/20 px-6 font-sans text-[11px] uppercase tracking-wider text-mist/80 hover:border-ignite hover:text-ignite"
        >
          Add Noir Cuir
        </button>
      </div>
    </div>
  );
}

function TrustRow() {
  const items = [
    { icon: Truck, label: "Free over BDT 5,000" },
    { icon: ShieldCheck, label: "Secure payment" },
    { icon: Tag, label: "Ritual guarantee" },
  ];
  return (
    <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-xl border border-bone/10 bg-ink/40 px-4 py-3 backdrop-blur-md"
        >
          <Icon className="h-4 w-4 text-ignite" strokeWidth={1.6} />
          <span className="font-sans text-[11px] uppercase tracking-wider text-mist/70">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Summary({
  subtotal,
  shipping,
  discount,
  total,
  coupon,
  setCoupon,
  apply,
  applied,
}: {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  coupon: string;
  setCoupon: (v: string) => void;
  apply: () => void;
  applied: boolean;
}) {
  return (
    <div className="rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/40 to-ink/60 p-6 sm:p-8">
      <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">Summary</p>
      <h3 className="mt-2 font-serif text-3xl text-bone">Order</h3>

      <dl className="mt-8 space-y-4 border-t border-bone/10 pt-6 font-sans text-[13px] text-mist/80">
        <Row label="Subtotal" value={priceBDT(subtotal)} />
        <Row label="Shipping" value={priceBDT(shipping)} />
        {discount > 0 && <Row label="Discount" value={`− ${priceBDT(discount)}`} accent />}
      </dl>

      <div className="mt-6">
        <label className="mb-2 block font-sans text-[10px] uppercase tracking-sanctuary text-mist/70">
          Coupon code
        </label>
        <div className="flex gap-2">
          <input
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="ENKINDLE10"
            className="w-full rounded-full border border-bone/15 bg-ink/40 px-4 py-3 font-sans text-[13px] text-bone placeholder:text-mist/40 focus:border-ignite focus:outline-none"
          />
          <button
            onClick={apply}
            className="rounded-full border border-bone/20 px-5 font-sans text-[11px] uppercase tracking-wider text-bone hover:border-ignite hover:text-ignite"
          >
            Apply
          </button>
        </div>
        {applied && (
          <p className="mt-2 font-sans text-[11px] text-ignite">Coupon applied — 10% off.</p>
        )}
      </div>

      <div className="mt-8 flex items-baseline justify-between border-t border-bone/10 pt-6">
        <span className="font-sans text-[11px] uppercase tracking-sanctuary text-mist/70">Total</span>
        <span className="font-serif text-3xl text-bone tabular-nums">{priceBDT(total)}</span>
      </div>

      <Link
        to="/checkout"
        className="group mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-morocco px-8 font-sans text-[12px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)]"
      >
        Proceed to Checkout
        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
      </Link>
      <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-widest text-mist/50">
        Taxes calculated at checkout
      </p>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt>{label}</dt>
      <dd className={`tabular-nums ${accent ? "text-ignite" : "text-bone"}`}>{value}</dd>
    </div>
  );
}
