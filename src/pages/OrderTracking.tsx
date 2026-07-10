import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, CheckCircle2, Truck, Flame, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Field, Input } from "@/components/ui/Field";

const stages = [
  { icon: CheckCircle2, label: "Order received", note: "We've begun preparing your ritual." },
  { icon: Flame, label: "Hand-poured", note: "Poured, cured, and set to rest." },
  { icon: Package, label: "Packed", note: "Wrapped in linen. Ready for the road." },
  { icon: Truck, label: "In transit", note: "On its way to you." },
  { icon: MapPin, label: "Delivered", note: "Light it slowly." },
];

export default function OrderTracking() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get("id") ?? "");
  const active = query ? 2 : -1;

  return (
    <>
      <PageHero
        kicker="Where is my ritual?"
        title="Order Tracking"
        subtitle="Follow the quiet passage of your candle."
        crumbs={[{ label: "Home", to: "/" }, { label: "Tracking" }]}
      />
      <section className="bg-ink pb-24">
        <Container>
          <div className="mx-auto max-w-2xl">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3 rounded-2xl border border-bone/10 bg-cosmos/25 p-6 sm:flex-row sm:items-end sm:p-8"
            >
              <div className="flex-1">
                <Field id="orderid" label="Order number">
                  <Input
                    id="orderid"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="EK-123456"
                  />
                </Field>
              </div>
              <button className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-morocco px-8 font-sans text-[11px] uppercase tracking-wider text-bone hover:bg-ignite transition-all duration-500 hover:shadow-[0_0_28px_rgba(229,56,52,0.5)]">
                Track
              </button>
            </form>

            {query && (
              <motion.ol
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.12 } } }}
                className="mt-12 relative"
              >
                <div className="pointer-events-none absolute left-6 top-2 bottom-2 w-px bg-bone/10" />
                {stages.map((s, i) => {
                  const done = i <= active;
                  const Icon = s.icon;
                  return (
                    <motion.li
                      key={s.label}
                      variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}
                      className="relative flex gap-5 pb-8 pl-0"
                    >
                      <span
                        className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border ${
                          done
                            ? "border-ignite/60 bg-morocco text-bone shadow-[0_0_24px_rgba(229,56,52,0.5)]"
                            : "border-bone/15 bg-ink text-mist/50"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <div className="pt-1">
                        <p
                          className={`font-serif text-xl ${
                            done ? "text-bone" : "text-mist/50"
                          }`}
                        >
                          {s.label}
                        </p>
                        <p className="mt-1 font-sans text-[13px] text-mist/60">{s.note}</p>
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ol>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
