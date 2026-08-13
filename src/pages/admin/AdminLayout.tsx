import { useEffect, useState } from "react";
import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Image as ImageIcon,
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Container } from "@/components/ui/Container";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders & Inquiries", icon: ShoppingBag },
  { to: "/admin/media", label: "Media Library", icon: ImageIcon },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout() {
  const [session, setSession] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) checkAdmin(session.user.id);
      else setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) checkAdmin(session.user.id);
      else {
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkAdmin = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .single();

      if (error || !data) setIsAdmin(false);
      else setIsAdmin(true);
    } catch (err) {
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink">
        <Loader2 className="h-8 w-8 animate-spin text-ignite" />
      </div>
    );
  }

  if (!session || isAdmin === false) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-ink text-bone">
      {/* Mobile Header */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-bone/10 bg-ink/80 px-6 backdrop-blur-xl lg:hidden">
        <div className="font-serif text-xl tracking-wider text-bone">ENKINDLE <span className="text-[10px] uppercase tracking-widest text-ignite ml-1">Admin</span></div>
        <button onClick={() => setMobileMenuOpen(true)} className="text-mist/70">
          <Menu className="h-6 w-6" />
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink lg:hidden"
          >
            <div className="flex h-16 items-center justify-between px-6 border-b border-bone/10">
              <div className="font-serif text-xl tracking-wider text-bone">ENKINDLE</div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-mist/70">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="p-6 space-y-2">
              {adminLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-4 font-sans text-[12px] uppercase tracking-wider transition-all ${
                      isActive ? "bg-morocco text-bone" : "text-mist/70 hover:bg-bone/5"
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </NavLink>
              ))}
              <button
                onClick={handleSignOut}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-4 font-sans text-[12px] uppercase tracking-wider text-ignite hover:bg-ignite/10"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex pt-16 lg:pt-0">
        {/* Desktop Sidebar */}
        <aside className="fixed bottom-0 left-0 top-0 hidden w-64 flex-col border-r border-bone/10 bg-cosmos/20 backdrop-blur-xl lg:flex">
          <div className="flex h-24 items-center px-8 border-b border-bone/10">
            <div className="font-serif text-2xl tracking-wider text-bone">ENKINDLE</div>
          </div>
          <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
            <div className="mb-4 px-4 font-sans text-[9px] uppercase tracking-[0.2em] text-mist/40">Studio Control</div>
            {adminLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-4 py-3 font-sans text-[11px] uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? "bg-morocco text-bone shadow-[0_4px_20px_-4px_rgba(229,56,52,0.4)]"
                      : "text-mist/70 hover:bg-bone/5 hover:text-bone"
                  }`
                }
              >
                <link.icon className={`h-4 w-4 transition-transform group-hover:scale-110`} strokeWidth={1.5} />
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="p-4 border-t border-bone/10">
            <button
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 font-sans text-[11px] uppercase tracking-wider text-mist/50 transition-colors hover:text-ignite"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 lg:ml-64">
          <Container className="py-8 md:py-12">
            <Outlet />
          </Container>
        </main>
      </div>
    </div>
  );
}
