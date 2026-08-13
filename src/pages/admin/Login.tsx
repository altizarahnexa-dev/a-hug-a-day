import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import { AuthShell } from "@/components/account/AuthShell";
import { Field, Input } from "@/components/ui/Field";
import { supabase } from "@/integrations/supabase/client";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const nav = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;

      // Check if user is admin
      const { data: roleData, error: roleError } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", data.user.id)
        .eq("role", "admin")
        .single();

      if (roleError || !roleData) {
        await supabase.auth.signOut();
        throw new Error("Unauthorized: Admin access required.");
      }

      nav("/admin");
    } catch (err: any) {
      setError(err.message || "An error occurred during sign in.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Sanctuary Control"
      title="Admin Portal"
      subtitle="Enter the atelier management."
      altText="Lost?"
      altLink="Return to store"
      altHref="/"
    >
      <form onSubmit={handleLogin} className="space-y-5">
        {error && (
          <div className="rounded-lg bg-morocco/10 border border-morocco/20 p-3 text-[11px] uppercase tracking-wider text-ignite">
            {error}
          </div>
        )}
        <Field id="email" label="Admin Email">
          <Input 
            id="email" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
            placeholder="admin@enkindle.com"
          />
        </Field>
        <Field id="password" label="Password">
          <Input 
            id="password" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
            placeholder="••••••••"
          />
        </Field>
        <button 
          disabled={loading}
          className="group mt-2 inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-morocco px-8 font-sans text-[12px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Enter Atelier
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
}
