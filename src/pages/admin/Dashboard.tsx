import { useEffect, useState } from "react";
import { Package, ShoppingBag, Users, TrendingUp } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    inquiries: 0,
    featured: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const [products, inquiries] = await Promise.all([
        supabase.from("products").select("id, is_featured", { count: "exact" }),
        supabase.from("inquiries").select("id", { count: "exact" })
      ]);

      setStats({
        products: products.count || 0,
        inquiries: inquiries.count || 0,
        featured: products.data?.filter(p => p.is_featured).length || 0
      });
      setLoading(false);
    }
    fetchStats();
  }, []);

  const cards = [
    { label: "Total Rituals", value: stats.products, icon: Package, color: "text-ignite" },
    { label: "Active Inquiries", value: stats.inquiries, icon: ShoppingBag, color: "text-ignite" },
    { label: "Featured Masterpieces", value: stats.featured, icon: TrendingUp, color: "text-ignite" },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-serif text-4xl text-bone mb-2">Atelier Overview</h1>
        <p className="font-serif italic text-mist/60 text-lg">Curating the Enkindle sanctuary.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            className="group relative overflow-hidden rounded-2xl border border-bone/10 bg-cosmos/20 p-8 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-mist/40 mb-2">{card.label}</p>
                <p className="font-serif text-4xl text-bone">{loading ? "..." : card.value}</p>
              </div>
              <div className="rounded-full bg-bone/5 p-4 transition-transform duration-500 group-hover:scale-110">
                <card.icon className={`h-6 w-6 ${card.color}`} strokeWidth={1.5} />
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-ignite/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>

      <div className="rounded-2xl border border-bone/10 bg-cosmos/10 p-12 text-center backdrop-blur-md">
        <h3 className="font-serif text-xl text-bone mb-4">Welcome to the Enkindle Admin</h3>
        <p className="mx-auto max-w-lg font-serif italic text-mist/50">
          From this portal, you can manage the sanctuary's collection, monitor customer inquiries, and ensure the luxury aesthetic remains consistent across every digital touchpoint.
        </p>
      </div>
    </div>
  );
}
