import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AuthShell } from "@/components/account/AuthShell";
import { Field, Input } from "@/components/ui/Field";

export default function Register() {
  const nav = useNavigate();
  return (
    <AuthShell
      eyebrow="Begin"
      title="Create Account"
      subtitle="A private room, kept for you."
      altText="Already a returner?"
      altLink="Sign in"
      altHref="/login"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          nav("/account");
        }}
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="first" label="First name"><Input id="first" required /></Field>
          <Field id="last" label="Last name"><Input id="last" required /></Field>
        </div>
        <Field id="email" label="Email"><Input id="email" type="email" required /></Field>
        <Field id="password" label="Password"><Input id="password" type="password" required minLength={8} /></Field>
        <label className="flex items-start gap-2 font-sans text-[11px] text-mist/60">
          <input type="checkbox" required className="mt-0.5 h-3.5 w-3.5 accent-[#E53834]" />
          <span>I accept the terms and the ritual of privacy.</span>
        </label>
        <button className="group mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-morocco px-8 font-sans text-[12px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)]">
          Create Account
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
        </button>
      </form>
    </AuthShell>
  );
}
