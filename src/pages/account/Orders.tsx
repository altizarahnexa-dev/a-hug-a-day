import { Link } from "react-router-dom";
import { Package } from "lucide-react";
import { Panel } from "@/components/ui/Panel";

const orders = [
  { id: "EK-483921", date: "Jul 04, 2026", status: "In transit", total: "BDT 5,600", items: 2 },
  { id: "EK-472013", date: "Jun 18, 2026", status: "Delivered", total: "BDT 2,800", items: 1 },
  { id: "EK-461088", date: "May 30, 2026", status: "Delivered", total: "BDT 3,200", items: 1 },
  { id: "EK-452007", date: "May 12, 2026", status: "Delivered", total: "BDT 6,400", items: 2 },
];

export default function Orders() {
  return (
    <Panel eyebrow="History" title="Your Orders">
      <ul className="divide-y divide-bone/10">
        {orders.map((o) => (
          <li key={o.id} className="grid grid-cols-2 gap-3 py-5 sm:grid-cols-[auto_1fr_auto_auto_auto] sm:items-center sm:gap-6">
            <Package className="hidden h-4 w-4 text-ignite sm:block" strokeWidth={1.6} />
            <div className="col-span-2 sm:col-span-1">
              <p className="font-serif text-xl text-bone">{o.id}</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-mist/50">
                {o.date} · {o.items} item{o.items === 1 ? "" : "s"}
              </p>
            </div>
            <span className="justify-self-start rounded-full border border-bone/15 px-3 py-1 font-sans text-[10px] uppercase tracking-wider text-mist/70 sm:justify-self-auto">
              {o.status}
            </span>
            <span className="justify-self-end font-serif text-lg text-bone tabular-nums">{o.total}</span>
            <Link
              to={`/account/orders/${o.id}`}
              className="col-span-2 justify-self-end font-sans text-[11px] uppercase tracking-wider text-ignite hover:text-bone sm:col-span-1"
            >
              Details →
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
