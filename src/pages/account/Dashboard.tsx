import { Link } from "react-router-dom";
import { Package, Heart, MapPin, ArrowRight } from "lucide-react";
import { Panel } from "@/components/ui/Panel";

const stats = [
  { label: "Open Orders", value: "2", to: "/account/orders" },
  { label: "Saved Rituals", value: "4", to: "/account/saved" },
  { label: "Sanctuary Points", value: "180", to: "/account" },
];

const recent = [
  { id: "EK-483921", date: "Jul 04", status: "In transit", total: "BDT 5,600" },
  { id: "EK-472013", date: "Jun 18", status: "Delivered", total: "BDT 2,800" },
  { id: "EK-461088", date: "May 30", status: "Delivered", total: "BDT 3,200" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <Panel eyebrow="Good evening" title="Welcome back, Amara">
        <p className="max-w-lg font-serif italic text-mist/70">
          Your rituals are waiting. Return whenever the room asks for you.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              className="group flex items-baseline justify-between rounded-xl border border-bone/10 bg-ink/40 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-ignite/40"
            >
              <div>
                <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">{s.label}</p>
                <p className="mt-2 font-serif text-4xl text-bone">{s.value}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-mist/50 transition-all group-hover:translate-x-1 group-hover:text-ignite" />
            </Link>
          ))}
        </div>
      </Panel>

      <Panel
        eyebrow="Recent"
        title="Orders"
        action={
          <Link to="/account/orders" className="font-sans text-[11px] uppercase tracking-wider text-ignite hover:text-bone">
            View all →
          </Link>
        }
      >
        <ul className="divide-y divide-bone/10">
          {recent.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4">
              <Package className="h-4 w-4 shrink-0 text-ignite" strokeWidth={1.6} />
              <div className="min-w-0 flex-1 basis-[calc(100%-2rem)] sm:basis-auto">
                <p className="font-serif text-lg text-bone break-all">{o.id}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-mist/50">{o.date}</p>
              </div>
              <span className="font-sans text-[11px] uppercase tracking-wider text-mist/70">{o.status}</span>
              <span className="font-serif text-bone tabular-nums">{o.total}</span>
              <Link
                to={`/account/orders/${o.id}`}
                className="ml-auto font-sans text-[11px] uppercase tracking-wider text-ignite hover:text-bone"
              >
                Details →
              </Link>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid gap-6 md:grid-cols-2">
        <QuickCard icon={Heart} title="Saved Rituals" to="/account/saved" body="Return to the ones you loved." />
        <QuickCard icon={MapPin} title="Addresses" to="/account/addresses" body="Where the sanctuary arrives." />
      </div>
    </div>
  );
}

function QuickCard({
  icon: Icon,
  title,
  body,
  to,
}: {
  icon: typeof Package;
  title: string;
  body: string;
  to: string;
}) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-5 rounded-2xl border border-bone/10 bg-cosmos/25 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ignite/40 hover:shadow-[0_20px_60px_-20px_rgba(229,56,52,0.45)]"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-bone/15 bg-ink/40 text-ignite">
        <Icon className="h-5 w-5" strokeWidth={1.5} />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-serif text-2xl text-bone">{title}</h3>
        <p className="mt-1 font-serif italic text-mist/70">{body}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-mist/50 transition-all group-hover:translate-x-1 group-hover:text-ignite" />
    </Link>
  );
}
