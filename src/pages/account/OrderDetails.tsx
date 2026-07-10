import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Package, MapPin, CreditCard } from "lucide-react";
import { Panel } from "@/components/ui/Panel";
import candleHero from "@/assets/hero-match.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";

const items = [
  { id: "noir", name: "Noir Cuir", fragrance: "Leather · Smoke", qty: 1, price: "BDT 2,800", image: candleHero },
  { id: "oud", name: "Oud Silence", fragrance: "Oud · Amber", qty: 1, price: "BDT 2,800", image: candleTestimonial },
];

export default function OrderDetails() {
  const { id = "EK-000000" } = useParams();
  return (
    <div className="space-y-8">
      <Link to="/account/orders" className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-wider text-mist/70 hover:text-ignite">
        <ArrowLeft className="h-4 w-4" /> All Orders
      </Link>

      <Panel eyebrow={id} title="Order Details"
        action={
          <Link to={`/order-tracking?id=${id}`} className="rounded-full border border-bone/20 px-5 py-3 font-sans text-[11px] uppercase tracking-wider text-bone hover:border-ignite hover:text-ignite">
            Track shipment
          </Link>
        }
      >
        <ul className="divide-y divide-bone/10">
          {items.map((i) => (
            <li key={i.id} className="flex items-center gap-4 py-5">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-bone/10">
                <img src={i.image} alt={i.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-serif text-lg text-bone">{i.name}</p>
                <p className="font-sans text-[11px] uppercase tracking-wider text-mist/60">{i.fragrance}</p>
              </div>
              <span className="font-mono text-[11px] text-mist/60">× {i.qty}</span>
              <span className="font-serif text-bone tabular-nums">{i.price}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-6 space-y-3 border-t border-bone/10 pt-6 font-sans text-[13px] text-mist/80">
          <Row label="Subtotal" value="BDT 5,600" />
          <Row label="Shipping" value="BDT 150" />
          <div className="mt-3 flex items-baseline justify-between border-t border-bone/10 pt-3">
            <span className="font-sans text-[11px] uppercase tracking-sanctuary text-mist/70">Total</span>
            <span className="font-serif text-2xl text-bone tabular-nums">BDT 5,750</span>
          </div>
        </dl>
      </Panel>

      <div className="grid gap-6 md:grid-cols-2">
        <Panel eyebrow="Shipping to" title="">
          <MapPin className="mb-3 h-4 w-4 text-ignite" />
          <p className="font-serif text-lg text-bone">Amara Rahman</p>
          <p className="mt-1 font-sans text-[13px] text-mist/70">House 24, Road 11, Banani<br />Dhaka 1213, Bangladesh</p>
        </Panel>
        <Panel eyebrow="Paid with" title="">
          <CreditCard className="mb-3 h-4 w-4 text-ignite" />
          <p className="font-serif text-lg text-bone">Visa · •••• 4242</p>
          <p className="mt-1 font-sans text-[13px] text-mist/70">Charged Jul 04, 2026</p>
        </Panel>
      </div>
    </div>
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
