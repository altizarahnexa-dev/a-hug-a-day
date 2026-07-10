import { MapPin, Plus, Pencil, Trash2, Star } from "lucide-react";
import { Panel } from "@/components/ui/Panel";

const list = [
  { id: 1, label: "Home", name: "Amara Rahman", body: "House 24, Road 11, Banani\nDhaka 1213, Bangladesh", primary: true },
  { id: 2, label: "Studio", name: "Amara Rahman", body: "Level 4, 22 Gulshan Ave\nDhaka 1212, Bangladesh", primary: false },
];

export default function Addresses() {
  return (
    <Panel
      eyebrow="Where sanctuary arrives"
      title="Addresses"
      action={
        <button className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-morocco px-6 font-sans text-[11px] uppercase tracking-wider text-bone hover:bg-ignite transition-all duration-500 hover:shadow-[0_0_28px_rgba(229,56,52,0.5)]">
          <Plus className="h-4 w-4" /> Add Address
        </button>
      }
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {list.map((a) => (
          <li
            key={a.id}
            className="relative rounded-2xl border border-bone/10 bg-ink/40 p-6 backdrop-blur-md"
          >
            {a.primary && (
              <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-ignite/40 bg-morocco/25 px-3 py-1 font-sans text-[10px] uppercase tracking-widest text-bone">
                <Star className="h-3 w-3" /> Default
              </span>
            )}
            <MapPin className="h-4 w-4 text-ignite" />
            <p className="mt-3 font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">{a.label}</p>
            <p className="mt-2 font-serif text-xl text-bone">{a.name}</p>
            <p className="mt-2 whitespace-pre-line font-sans text-[13px] text-mist/70">{a.body}</p>

            <div className="mt-5 flex gap-3">
              <button className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider text-mist/70 hover:text-ignite">
                <Pencil className="h-3 w-3" /> Edit
              </button>
              <button className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider text-mist/50 hover:text-ignite">
                <Trash2 className="h-3 w-3" /> Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
