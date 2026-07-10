import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Field, Input, Textarea } from "@/components/ui/Field";

export default function Contact() {
  return (
    <>
      <PageHero
        kicker="Say hello"
        title="Contact the Atelier"
        subtitle="A note by hand, answered in kind."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />
      <section className="bg-ink pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-14">
            <aside className="space-y-5">
              {[
                { icon: Mail, label: "Write", body: "hello@enkindle.studio", href: "mailto:hello@enkindle.studio" },
                { icon: Phone, label: "Call", body: "+880 1712 000 000" },
                { icon: MapPin, label: "Visit", body: "Studio 4, Gulshan Avenue\nDhaka, Bangladesh" },
              ].map(({ icon: Icon, label, body, href }) => (
                <div key={label} className="rounded-2xl border border-bone/10 bg-cosmos/25 p-6">
                  <Icon className="h-4 w-4 text-ignite" strokeWidth={1.6} />
                  <p className="mt-3 font-sans text-[10px] uppercase tracking-sanctuary text-mist/60">{label}</p>
                  {href ? (
                    <a href={href} className="mt-2 block font-serif text-xl text-bone hover:text-ignite whitespace-pre-line">
                      {body}
                    </a>
                  ) : (
                    <p className="mt-2 whitespace-pre-line font-serif text-xl text-bone">{body}</p>
                  )}
                </div>
              ))}
              <p className="font-mono text-[10px] uppercase tracking-widest text-mist/50">Studio hours · Sat–Thu · 11–19</p>
            </aside>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-2xl border border-bone/10 bg-cosmos/25 p-6 sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name"><Input id="name" required /></Field>
                <Field id="email" label="Email"><Input id="email" type="email" required /></Field>
                <div className="sm:col-span-2">
                  <Field id="subject" label="Subject"><Input id="subject" /></Field>
                </div>
                <div className="sm:col-span-2">
                  <Field id="msg" label="Message"><Textarea id="msg" rows={6} required /></Field>
                </div>
              </div>
              <button className="group mt-6 inline-flex min-h-[52px] items-center gap-3 rounded-full bg-morocco px-8 font-sans text-[12px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)]">
                Send Note
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </Container>
      </section>
    </>
  );
}
