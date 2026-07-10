import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { AuthShell } from "@/components/account/AuthShell";
import { Field, Input } from "@/components/ui/Field";

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell
      eyebrow="A gentle reset"
      title="Forgot Password"
      subtitle="We'll send a link. Nothing rushed."
      altText="Remembered it?"
      altLink="Sign in"
      altHref="/login"
    >
      {sent ? (
        <div className="text-center">
          <p className="font-serif text-xl text-bone">Check your inbox.</p>
          <p className="mt-2 font-serif italic text-mist/70">
            A reset link is on its way to you.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-5"
        >
          <Field id="email" label="Email"><Input id="email" type="email" required /></Field>
          <button className="group inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-morocco px-8 font-sans text-[12px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)]">
            Send Reset Link
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </button>
        </form>
      )}
    </AuthShell>
  );
}
