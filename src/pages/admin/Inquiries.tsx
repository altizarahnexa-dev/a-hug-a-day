import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { 
  MessageSquare, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  MoreVertical,
  ExternalLink,
  Loader2,
  Inbox
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchInquiries();
  }, []);

  async function fetchInquiries() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setInquiries(data || []);
    } catch (err) {
      console.error("Error fetching inquiries:", err);
    } finally {
      setLoading(false);
    }
  }

  const filteredInquiries = inquiries.filter(i => 
    filter === "All" ? true : i.status === filter
  );

  const updateStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase
        .from("inquiries")
        .update({ status })
        .eq("id", id);
      
      if (error) throw error;
      setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-4xl text-bone">Inquiries</h1>
          <p className="mt-2 font-sans text-sm text-mist/60">WhatsApp clicks and order requests.</p>
        </div>
        <div className="flex h-12 items-center gap-1 rounded-full border border-bone/10 bg-cosmos/20 p-1">
          {["All", "New", "Responded", "Completed"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-full px-4 py-2 font-sans text-[11px] uppercase tracking-wider transition-all ${
                filter === s ? "bg-morocco text-bone" : "text-mist/50 hover:text-bone"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-ignite" />
        </div>
      ) : filteredInquiries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-bone/20 p-12 text-center">
          <Inbox className="mx-auto h-12 w-12 text-mist/20" />
          <h3 className="mt-4 font-serif text-xl text-bone">No inquiries found</h3>
          <p className="mt-2 font-sans text-sm text-mist/50">Wait for quiet souls to reach out.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-bone/10 bg-cosmos/20">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-sm">
              <thead>
                <tr className="border-b border-bone/10 bg-bone/5 text-[10px] uppercase tracking-widest text-mist/50">
                  <th className="px-6 py-4">Inquiry</th>
                  <th className="px-6 py-4">Ritual</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bone/5">
                <AnimatePresence mode="popLayout">
                  {filteredInquiries.map((inquiry) => (
                    <motion.tr
                      key={inquiry.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="group transition-colors hover:bg-bone/5"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/60 text-ignite">
                            <MessageSquare className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-bone">WhatsApp Message</p>
                            <p className="truncate text-[12px] text-mist/50">Click tracking</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="min-w-0">
                          <p className="font-medium text-bone">{inquiry.product_name}</p>
                          <p className="text-[12px] text-mist/50">৳{inquiry.price_bdt?.toLocaleString()}</p>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <select 
                          value={inquiry.status}
                          onChange={(e) => updateStatus(inquiry.id, e.target.value)}
                          className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-wider focus:outline-none ${
                            inquiry.status === 'New' ? 'bg-ignite/10 text-ignite' : 
                            inquiry.status === 'Responded' ? 'bg-blue-500/10 text-blue-400' :
                            'bg-green-500/10 text-green-400'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Responded">Responded</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                      <td className="px-6 py-5 text-right font-mono text-[11px] text-mist/50">
                        {new Date(inquiry.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="text-mist/40 hover:text-bone">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
