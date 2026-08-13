import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Truck,
  Gift,
  MessageSquare,
  Lock,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { useCart } from "@/context/CartContext";
import { priceBDT } from "@/lib/format";
import { supabase } from "@/integrations/supabase/client";

const methods = [
  { id: "stripe", label: "Card · Stripe", note: "Visa, MasterCard, AmEx" },
  { id: "sslcommerz", label: "SSLCommerz", note: "All local & international cards" },
  { id: "bkash", label: "bKash", note: "One-tap mobile payment" },
  { id: "nagad", label: "Nagad", note: "Instant transfer" },
  { id: "rocket", label: "Rocket", note: "Dutch-Bangla mobile" },
  { id: "cod", label: "Cash on Delivery", note: "Pay when you receive" },
];

const delivery = [
  { id: "standard", label: "Standard", days: "3–5 days", price: 150 },
  { id: "express", label: "Express", days: "1–2 days", price: 350 },
  { id: "pickup", label: "Atelier Pickup", days: "Dhaka only", price: 0 },
];

export default function Checkout() {
  const nav = useNavigate();
  const { items, subtotal, clear } = useCart();
  const [method, setMethod] = useState("stripe");
  const [ship, setShip] = useState("standard");
  const [giftWrap, setGiftWrap] = useState(false);
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
  }, []);

  const shipping = delivery.find((d) => d.id === ship)?.price ?? 0;
  const wrap = giftWrap ? 200 : 0;
  const total = subtotal + shipping + wrap;

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderId = `EK-${Math.floor(100000 + Math.random() * 899999)}`;
      
      // Log inquiry/order in DB
      for (const item of items) {
        await supabase.from("inquiries").insert({
          product_name: item.name,
          price_bdt: item.priceBDT,
          quantity: item.qty,
          status: 'New',
          message: `Order Method: ${method}, Shipping: ${ship}, Gift Wrap: ${giftWrap ? 'Yes' : 'No'}`
        });
      }

      clear();
      nav(`/order-success?id=${orderId}`);
    } catch (err) {
      console.error("Error placing order:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        kicker="Complete the Ritual"
        title="Checkout"
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Bag", to: "/bag" },
          { label: "Checkout" },
        ]}
      />

      {/* Progress */}
      <section className="bg-ink pb-6">
        <Container>
          <ol className="flex items-center justify-center gap-6 font-mono text-[10px] uppercase tracking-widest text-mist/50">
            <Step label="Bag" state="done" />
            <Divider />
            <Step label="Checkout" state="active" />
            <Divider />
            <Step label="Complete Ritual" state="idle" />
          </ol>
        </Container>
      </section>

      <section className="bg-ink pb-24">
        <Container>
          <form onSubmit={placeOrder} className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
            <div className="space-y-10">
              <Section eyebrow="01" title="Contact">
                <div className="grid gap-4 md:grid-cols-2">
                  <Field id="email" label="Email"><Input id="email" type="email" required placeholder="you@sanctuary.com" /></Field>
                  <Field id="phone" label="Phone"><Input id="phone" type="tel" required placeholder="+880" /></Field>
                </div>
              </Section>

              <Section eyebrow="02" title="Shipping">
                <div className="grid gap-4 md:grid-cols-2">
                  <Field id="first" label="First name"><Input id="first" required /></Field>
                  <Field id="last" label="Last name"><Input id="last" required /></Field>
                  <div className="md:col-span-2">
                    <Field id="addr" label="Address"><Input id="addr" required placeholder="Street, apartment" /></Field>
                  </div>
                  <Field id="city" label="City"><Input id="city" required /></Field>
                  <Field id="zip" label="Postal code"><Input id="zip" required /></Field>
                </div>
              </Section>

              <Section eyebrow="03" title="Delivery">
                <div className="grid gap-3">
                  {delivery.map((d) => (
                    <label
                      key={d.id}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all duration-500 ${
                        ship === d.id
                          ? "border-ignite/50 bg-morocco/20"
                          : "border-bone/10 bg-ink/40 hover:border-bone/30"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Truck className="h-4 w-4 text-ignite" strokeWidth={1.6} />
                        <span>
                          <span className="block font-serif text-lg text-bone">{d.label}</span>
                          <span className="font-sans text-[11px] uppercase tracking-wider text-mist/60">{d.days}</span>
                        </span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="font-serif text-bone tabular-nums">
                          {d.price === 0 ? "Free" : priceBDT(d.price)}
                        </span>
                        <input
                          type="radio"
                          name="ship"
                          value={d.id}
                          checked={ship === d.id}
                          onChange={() => setShip(d.id)}
                          className="sr-only"
                        />
                      </span>
                    </label>
                  ))}
                </div>
              </Section>

              <Section eyebrow="04" title="Payment">
                <div className="grid gap-3 sm:grid-cols-2">
                  {methods.map((m) => (
                    <label
                      key={m.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-all duration-500 ${
                        method === m.id
                          ? "border-ignite/50 bg-morocco/20 shadow-[inset_0_0_20px_rgba(229,56,52,0.25)]"
                          : "border-bone/10 bg-ink/40 hover:border-bone/30"
                      }`}
                    >
                      <CreditCard className="h-4 w-4 text-ignite" strokeWidth={1.6} />
                      <span className="flex-1">
                        <span className="block font-serif text-lg text-bone">{m.label}</span>
                        <span className="font-sans text-[11px] uppercase tracking-wider text-mist/60">{m.note}</span>
                      </span>
                      <input
                        type="radio"
                        name="method"
                        value={m.id}
                        checked={method === m.id}
                        onChange={() => setMethod(m.id)}
                        className="sr-only"
                      />
                    </label>
                  ))}
                </div>

                {(method === "stripe" || method === "sslcommerz") && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 grid gap-4 rounded-xl border border-bone/10 bg-cosmos/20 p-5"
                  >
                    <Field id="card" label="Card number"><Input id="card" placeholder="0000 0000 0000 0000" /></Field>
                    <div className="grid gap-4 md:grid-cols-2">
                      <Field id="exp" label="Expiry"><Input id="exp" placeholder="MM / YY" /></Field>
                      <Field id="cvc" label="CVC"><Input id="cvc" placeholder="123" /></Field>
                    </div>
                  </motion.div>
                )}
              </Section>

              <Section eyebrow="05" title="Gift & Notes" optional>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-bone/10 bg-ink/40 p-4">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="h-4 w-4 accent-[#E53834]"
                  />
                  <Gift className="h-4 w-4 text-ignite" strokeWidth={1.6} />
                  <span className="flex-1 font-serif text-bone">Add gift wrap</span>
                  <span className="font-serif text-mist/80 tabular-nums">{priceBDT(200)}</span>
                </label>
                <div className="mt-4">
                  <Field id="gift" label="Gift message (optional)">
                    <Textarea id="gift" placeholder="A note to accompany the ritual" />
                  </Field>
                </div>
                <div className="mt-4">
                  <Field id="notes" label={"Order notes"}>
                    <Textarea id="notes" placeholder="Delivery instructions, preferences…" />
                  </Field>
                </div>
                <p className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-mist/50">
                  <MessageSquare className="h-3 w-3" /> We read every note.
                </p>
              </Section>
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/40 to-ink/60 p-6 sm:p-8">
                <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">Order</p>
                <h3 className="mt-2 font-serif text-3xl text-bone">Summary</h3>

                <ul className="mt-6 space-y-4 border-t border-bone/10 pt-6">
                  {items.length === 0 && (
                    <li className="font-serif italic text-mist/60">Your bag is empty.</li>
                  )}
                  {items.map((i) => (
                    <li key={i.id} className="flex items-center gap-4">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-bone/10">
                        <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-bone">{i.name}</p>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-mist/50">
                          × {i.qty}
                        </p>
                      </div>
                      <p className="font-serif text-bone tabular-nums">{priceBDT(i.priceBDT * i.qty)}</p>
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 space-y-3 border-t border-bone/10 pt-6 font-sans text-[13px] text-mist/80">
                  <Row label="Subtotal" value={priceBDT(subtotal)} />
                  <Row label="Shipping" value={shipping === 0 ? "Free" : priceBDT(shipping)} />
                  {wrap > 0 && <Row label="Gift wrap" value={priceBDT(wrap)} />}
                </dl>

                <div className="mt-6 flex items-baseline justify-between border-t border-bone/10 pt-6">
                  <span className="font-sans text-[11px] uppercase tracking-sanctuary text-mist/70">Total</span>
                  <span className="font-serif text-3xl text-bone tabular-nums">{priceBDT(total)}</span>
                </div>

                <button
                  type="submit"
                  className="group mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-morocco px-8 font-sans text-[12px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)]"
                >
                  Complete Ritual
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </button>
                <p className="mt-4 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-widest text-mist/50">
                  <Lock className="h-3 w-3" /> Encrypted · Secure checkout
                </p>
                <Link to="/bag" className="mt-4 block text-center font-sans text-[11px] uppercase tracking-wider text-mist/60 hover:text-ignite">
                  ← Return to Bag
                </Link>
              </div>
            </aside>
          </form>
        </Container>
      </section>
    </>
  );
}

function Section({
  eyebrow,
  title,
  children,
  optional,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <section className="rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/25 to-ink/60 p-6 sm:p-8 md:p-10">
      <header className="mb-6 flex items-baseline gap-4">
        <span className="font-mono text-[11px] tracking-widest text-ignite">{eyebrow}</span>
        <h2 className="font-serif text-2xl text-bone md:text-3xl">{title}</h2>
        {optional && (
          <span className="font-sans text-[10px] uppercase tracking-widest text-mist/50">Optional</span>
        )}
      </header>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt>{label}</dt>
      <dd className="tabular-nums text-bone">{value}</dd>
    </div>
  );
}

function Step({ label, state }: { label: string; state: "done" | "active" | "idle" }) {
  return (
    <li className="flex items-center gap-2">
      {state === "done" ? (
        <CheckCircle2 className="h-4 w-4 text-ignite" />
      ) : (
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${
            state === "active" ? "bg-ignite" : "bg-mist/30"
          }`}
        />
      )}
      <span className={state === "idle" ? "text-mist/40" : "text-bone"}>{label}</span>
    </li>
  );
}

function Divider() {
  return <span className="h-px w-10 bg-bone/15" aria-hidden />;
}
