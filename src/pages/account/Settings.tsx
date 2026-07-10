import { Panel } from "@/components/ui/Panel";
import { Field, Input } from "@/components/ui/Field";

export default function Settings() {
  return (
    <div className="space-y-8">
      <Panel eyebrow="Your name" title="Profile">
        <form className="grid gap-5 sm:grid-cols-2">
          <Field id="first" label="First name"><Input id="first" defaultValue="Amara" /></Field>
          <Field id="last" label="Last name"><Input id="last" defaultValue="Rahman" /></Field>
          <div className="sm:col-span-2">
            <Field id="email" label="Email"><Input id="email" type="email" defaultValue="amara@sanctuary.com" /></Field>
          </div>
          <Field id="phone" label="Phone"><Input id="phone" defaultValue="+880 1712 000 000" /></Field>
          <Field id="birth" label="Birthday"><Input id="birth" type="date" /></Field>
          <div className="sm:col-span-2">
            <button className="mt-2 inline-flex min-h-[48px] items-center justify-center rounded-full bg-morocco px-8 font-sans text-[11px] uppercase tracking-wider text-bone hover:bg-ignite transition-all duration-500 hover:shadow-[0_0_28px_rgba(229,56,52,0.5)]">
              Save Profile
            </button>
          </div>
        </form>
      </Panel>

      <Panel eyebrow="A quieter door" title="Password">
        <form className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field id="cur" label="Current password"><Input id="cur" type="password" /></Field>
          </div>
          <Field id="new" label="New password"><Input id="new" type="password" /></Field>
          <Field id="conf" label="Confirm"><Input id="conf" type="password" /></Field>
          <div className="sm:col-span-2">
            <button className="mt-2 inline-flex min-h-[48px] items-center justify-center rounded-full border border-bone/20 px-8 font-sans text-[11px] uppercase tracking-wider text-bone hover:border-ignite hover:text-ignite">
              Update Password
            </button>
          </div>
        </form>
      </Panel>

      <Panel eyebrow="Quietly" title="Preferences">
        <div className="space-y-4">
          {[
            { label: "Journal newsletter", note: "Slow letters, not marketing." },
            { label: "New ritual releases", note: "Only when the studio releases." },
            { label: "Order updates", note: "The essential." },
          ].map((p, i) => (
            <label key={p.label} className="flex items-center justify-between rounded-xl border border-bone/10 bg-ink/40 p-5">
              <div>
                <p className="font-serif text-lg text-bone">{p.label}</p>
                <p className="font-sans text-[11px] uppercase tracking-wider text-mist/60">{p.note}</p>
              </div>
              <input type="checkbox" defaultChecked={i !== 1} className="h-4 w-4 accent-[#E53834]" />
            </label>
          ))}
        </div>
      </Panel>
    </div>
  );
}
