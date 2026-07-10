import { useNavigate, Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AuthShell } from "@/components/account/AuthShell";
import { Field, Input } from "@/components/ui/Field";

export default function Login() {
  const nav = useNavigate();
  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign In"
      subtitle="Return to your quiet."
      altText="New to ENKINDLE?"
      altLink="Create an account"
      altHref="/register"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          nav("/account");
        }}
        className="space-y-5"
      >
        <Field id="email" label="Email"><Input id="email" type="email" required /></Field>
        <Field id="password" label="Password"><Input id="password" type="password" required /></Field>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
          <label className="inline-flex items-center gap-2 font-sans text-mist/70">
            <input type="checkbox" className="h-3.5 w-3.5 accent-[#E53834]" />
            Remember
          </label>
          <Link to="/forgot-password" className="text-mist/70 hover:text-ignite">
            Forgot?
          </Link>
        </div>
        <button className="group mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-morocco px-8 font-sans text-[12px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)]">
          Enter Sanctuary
          <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
        </button>
      </form>
    </AuthShell>
  );
}
