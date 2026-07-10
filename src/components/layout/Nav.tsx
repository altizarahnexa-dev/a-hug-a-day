import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, User, ShoppingBag, Instagram, Facebook, Mail, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { useCart } from "@/context/CartContext";
import logoAsset from "@/assets/enkindle-logo.png.asset.json";
import { useBagFeedback } from "@/components/feedback/BagFeedback";

const links = [
  { label: "Collection", href: "/collection" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const secondaryLinks = [
  { label: "Saved Rituals", href: "/account/saved" },
  { label: "Account", href: "/account" },
  { label: "FAQ", href: "/faq" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
  { label: "Privacy", href: "/privacy" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const nav = useNavigate();
  const { count, items } = useCart();
  const { pulseKey } = useBagFeedback();
  const lastItem = items[items.length - 1];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3 glass border-b border-bone/10" : "py-5",
      )}
    >
      <Container className="flex items-center justify-between gap-6">
        <Link
          to="/"
          className="inline-flex items-center leading-none"
          aria-label="Enkindle — home"
        >
          <img
            src={logoAsset.url}
            alt="Enkindle"
            fetchPriority="high"
            decoding="async"
            width={220}
            height={52}
            style={{ maxWidth: 220 }}
            className="block h-[38px] md:h-[46px] lg:h-[52px] w-auto max-w-[220px] object-contain select-none"
            draggable={false}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                to={l.href}
                className={cn(
                  "relative font-sans text-[10px] uppercase tracking-sanctuary transition-colors duration-500 after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:h-px after:bg-ignite after:origin-left after:transition-transform after:duration-500",
                  active
                    ? "text-bone after:scale-x-100"
                    : "text-bone/80 hover:text-bone after:scale-x-0 hover:after:scale-x-100",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => nav("/search")}
            aria-label="Search"
            className="hidden md:inline-flex h-10 w-10 items-center justify-center text-bone hover:text-ignite transition-colors"
          >
            <Search className="h-4 w-4" strokeWidth={1.7} />
          </button>
          <Link
            to="/account"
            aria-label="Account"
            className="hidden md:inline-flex h-10 w-10 items-center justify-center text-bone hover:text-ignite transition-colors"
          >
            <User className="h-4 w-4" strokeWidth={1.7} />
          </Link>
          <Link
            to="/bag"
            aria-label="Sanctuary Bag"
            className="relative inline-flex h-10 items-center gap-2 px-2 text-bone hover:text-ignite transition-colors"
          >
            <motion.span
              key={`bag-${pulseKey}`}
              initial={pulseKey === 0 ? false : { scale: 1 }}
              animate={pulseKey === 0 ? undefined : { scale: [1, 1.35, 0.92, 1.08, 1], rotate: [0, -8, 6, -3, 0] }}
              transition={{ duration: 0.75, ease }}
              className="inline-flex"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.7} />
            </motion.span>
            <span className="hidden lg:inline font-sans text-[10px] uppercase tracking-sanctuary">
              Bag
            </span>
            <motion.span
              key={`count-${pulseKey}-${count}`}
              initial={pulseKey === 0 ? false : { scale: 0.6, opacity: 0.4, color: "#E53834" }}
              animate={{ scale: 1, opacity: 1, color: "rgba(201,211,211,0.7)" }}
              transition={{ duration: 0.5, ease }}
              className="font-mono text-[10px]"
            >
              ({count})
            </motion.span>
          </Link>
          <button
            className="inline-flex h-10 w-10 items-center justify-center text-bone hover:text-ignite transition-colors md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <MobileDrawer
            onClose={() => setOpen(false)}
            count={count}
            lastItem={lastItem}
            pathname={pathname}
          />
        )}
      </AnimatePresence>
    </header>
  );
}

type DrawerProps = {
  onClose: () => void;
  count: number;
  lastItem?: { id: string; name: string; fragrance: string; image: string };
  pathname: string;
};

function MobileDrawer({ onClose, count, lastItem, pathname }: DrawerProps) {
  const stagger = (i: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: 0.15 + i * 0.05 } },
    exit: { opacity: 0, y: 8, transition: { duration: 0.2, ease } },
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.3, ease } }}
      exit={{ opacity: 0, transition: { duration: 0.25, ease } }}
      className="fixed inset-0 z-[60] md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      {/* Backdrop */}
      <motion.button
        aria-label="Close menu backdrop"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/40"
      />

      {/* Panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0, transition: { duration: 0.3, ease } }}
        exit={{ x: "100%", transition: { duration: 0.3, ease } }}
        className="absolute inset-y-0 right-0 w-full max-w-full h-full flex flex-col overflow-y-auto overflow-x-hidden"
        style={{
          background:
            "radial-gradient(120% 55% at 50% 0%, rgba(73,17,17,0.55), rgba(73,17,17,0) 60%), linear-gradient(180deg, #1a0a0a 0%, #0B1C1C 45%, #000000 100%)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: "inset 0 0 120px rgba(0,0,0,0.6), inset 0 0 200px rgba(100,100,100,0.03)",
        }}
      >
        {/* Vignette */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(140% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />

        <div className="relative flex flex-col min-h-full">
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 pt-5 pb-4">
            <Link to="/" onClick={onClose} aria-label="Enkindle — home" className="inline-flex items-center">
              <img
                src={logoAsset.url}
                alt="Enkindle"
                width={200}
                height={44}
                className="block h-[36px] w-auto object-contain select-none"
                draggable={false}
              />
            </Link>
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone hover:text-ignite hover:border-bone/30 transition-colors"
            >
              <X className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>

          {/* Quick actions */}
          <motion.div {...stagger(0)} className="px-5">
            <div className="grid grid-cols-3 gap-2.5">
              <QuickAction to="/search" onClose={onClose} icon={<Search className="h-4 w-4" strokeWidth={1.6} />} label="Search" />
              <QuickAction to="/account" onClose={onClose} icon={<User className="h-4 w-4" strokeWidth={1.6} />} label="Account" />
              <QuickAction
                to="/bag"
                onClose={onClose}
                icon={<ShoppingBag className="h-4 w-4" strokeWidth={1.6} />}
                label="Sanctuary Bag"
                badge={count > 0 ? count : undefined}
              />
            </div>
          </motion.div>

          {/* Primary nav */}
          <nav className="px-5 pt-8" aria-label="Primary mobile">
            <ul className="flex flex-col gap-1.5">
              {links.map((l, i) => {
                const active = pathname === l.href || pathname.startsWith(l.href + "/");
                return (
                  <motion.li key={l.href} {...stagger(1 + i)}>
                    <Link
                      to={l.href}
                      onClick={onClose}
                      className={cn(
                        "group inline-flex items-baseline gap-3 font-serif leading-none tracking-tight transition-colors",
                        "text-[38px] xs:text-[40px]",
                        active ? "text-ignite" : "text-bone hover:text-ignite",
                      )}
                    >
                      <span className="relative">
                        {l.label}
                        <span
                          className={cn(
                            "absolute left-0 right-0 -bottom-1 h-px bg-ignite origin-left transition-transform duration-500",
                            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                          )}
                        />
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Featured CTA */}
          <motion.div {...stagger(6)} className="px-5 pt-8">
            <Link
              to={lastItem ? `/collection/${lastItem.id}` : "/collection"}
              onClick={onClose}
              className="group relative flex items-center gap-4 rounded-2xl p-3.5 overflow-hidden"
              style={{
                background: "rgba(73,17,17,0.45)",
                border: "1px solid rgba(244,242,242,0.08)",
                boxShadow: "0 1px 2px rgba(0,0,0,0.25)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
              }}
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-bone/5 border border-bone/10">
                {lastItem?.image ? (
                  <img
                    src={lastItem.image}
                    alt={lastItem.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-bone/40">
                    <ShoppingBag className="h-5 w-5" strokeWidth={1.4} />
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-sans text-[9px] uppercase tracking-sanctuary text-bone/50">
                  Continue Your Ritual
                </p>
                <p className="mt-1 font-serif text-[17px] text-bone truncate">
                  {lastItem?.name ?? "Return to the Sanctuary"}
                </p>
                <p className="mt-0.5 font-sans text-[11px] text-bone/55 truncate">
                  {lastItem?.fragrance ?? "Explore the collection"}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-bone/60 group-hover:text-ignite transition-colors shrink-0" strokeWidth={1.6} />
            </Link>
          </motion.div>

          {/* Secondary nav */}
          <motion.nav {...stagger(7)} className="px-5 pt-8" aria-label="Secondary mobile">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {secondaryLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    onClick={onClose}
                    className="font-sans text-[11px] uppercase tracking-sanctuary text-bone/65 hover:text-bone transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Newsletter */}
          <motion.div {...stagger(8)} className="px-5 pt-8">
            <p className="font-serif text-[18px] text-bone">Receive Quiet Once a Week</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
              }}
              className="mt-3 flex items-center gap-2 rounded-full border border-bone/15 pl-4 pr-1.5 py-1.5"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <input
                type="email"
                required
                placeholder="Your email"
                className="flex-1 min-w-0 bg-transparent font-sans text-[12px] text-bone placeholder:text-bone/40 outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-bone/10 hover:bg-ignite hover:text-bone text-bone px-3.5 py-2 font-sans text-[10px] uppercase tracking-sanctuary transition-colors"
              >
                Send Me Silence
              </button>
            </form>
          </motion.div>

          {/* Footer */}
          <motion.div {...stagger(9)} className="mt-auto px-5 pt-10 pb-8">
            <div className="h-px w-full bg-bone/10" />
            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SocialLink label="Instagram" href="https://instagram.com" icon={<Instagram className="h-4 w-4" strokeWidth={1.5} />} />
                <SocialLink label="Facebook" href="https://facebook.com" icon={<Facebook className="h-4 w-4" strokeWidth={1.5} />} />
                <SocialLink label="Pinterest" href="https://pinterest.com" icon={<PinterestGlyph />} />
                <SocialLink label="Email" href="mailto:hello@enkindle.co" icon={<Mail className="h-4 w-4" strokeWidth={1.5} />} />
              </div>
              <p className="font-sans text-[9px] uppercase tracking-sanctuary text-bone/40">
                © {new Date().getFullYear()} Enkindle
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function QuickAction({
  to,
  onClose,
  icon,
  label,
  badge,
}: {
  to: string;
  onClose: () => void;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}) {
  return (
    <Link
      to={to}
      onClick={onClose}
      className="group relative flex flex-col items-center justify-center gap-1.5 rounded-2xl py-3.5 px-2 text-bone hover:text-ignite transition-colors"
      style={{
        background: "rgba(73,17,17,0.45)",
        border: "1px solid rgba(244,242,242,0.08)",
        boxShadow: "0 1px 2px rgba(0,0,0,0.25)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
    >
      <span className="relative inline-flex">
        {icon}
        {badge !== undefined && (
          <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-ignite text-bone font-mono text-[9px] flex items-center justify-center leading-none">
            {badge}
          </span>
        )}
      </span>
      <span className="font-sans text-[9px] uppercase tracking-sanctuary text-bone/70 group-hover:text-bone transition-colors text-center leading-tight">
        {label}
      </span>
    </Link>
  );
}

function SocialLink({ label, href, icon }: { label: string; href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-bone/10 text-bone/70 hover:text-ignite hover:border-bone/25 transition-colors"
    >
      {icon}
    </a>
  );
}

function PinterestGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="9" />
      <path d="M11 8c2 0 4 1.2 4 3.6 0 2.3-1.6 3.9-3.4 3.9-.7 0-1.4-.4-1.6-.9l-.7 2.7c-.3 1-.9 1.9-1.4 2.6" />
    </svg>
  );
}
