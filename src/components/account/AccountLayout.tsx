import { NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  Heart,
  MapPin,
  CreditCard,
  User,
  LogOut,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";

const links = [
  { to: "/account", label: "Sanctuary", icon: LayoutDashboard, end: true },
  { to: "/account/orders", label: "Orders", icon: Package },
  { to: "/account/saved", label: "Saved Rituals", icon: Heart },
  { to: "/account/addresses", label: "Addresses", icon: MapPin },
  { to: "/account/payment", label: "Payment", icon: CreditCard },
  { to: "/account/settings", label: "Profile", icon: User },
];

export default function AccountLayout() {
  return (
    <>
      <PageHero
        kicker="Your Account"
        title="The Atelier"
        subtitle="A private room for your rituals, orders, and returns."
        crumbs={[{ label: "Home", to: "/" }, { label: "Account" }]}
      />
      <section className="bg-ink pb-24">
        <Container>
          <div className="grid w-full gap-8 lg:grid-cols-[260px_1fr] lg:gap-12">
            <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
              <nav
                aria-label="Account"
                className="-mx-1 flex max-w-full flex-row gap-2 overflow-x-auto rounded-2xl border border-bone/10 bg-cosmos/30 p-2 [scrollbar-width:none] [-ms-overflow-style:none] [scroll-snap-type:x_mandatory] lg:mx-0 lg:flex-col lg:overflow-visible lg:p-3 [&::-webkit-scrollbar]:hidden"
              >
                {links.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `group flex min-h-[48px] shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 font-sans text-[11px] uppercase tracking-wider transition-all duration-500 [scroll-snap-align:start] lg:shrink ${
                        isActive
                          ? "bg-morocco text-bone shadow-[inset_0_0_18px_rgba(229,56,52,0.35)]"
                          : "text-mist/70 hover:bg-ink/60 hover:text-bone"
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                    <span>{label}</span>
                  </NavLink>
                ))}
                <button
                  type="button"
                  className="mt-0 flex min-h-[48px] shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 font-sans text-[11px] uppercase tracking-wider text-mist/50 transition-colors hover:text-ignite lg:mt-2 lg:shrink"
                >
                  <LogOut className="h-4 w-4" strokeWidth={1.6} />
                  <span>Sign Out</span>
                </button>
              </nav>
            </aside>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-0 max-w-full"
            >
              <Outlet />
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}
