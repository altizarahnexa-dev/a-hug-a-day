import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, User, ShoppingBag } from "lucide-react";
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

const menuLinks = [
  ...links,
  { label: "Saved Rituals", href: "/account/saved" },
  { label: "Account", href: "/account" },
  { label: "FAQ", href: "/faq" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const nav = useNavigate();
  const { count } = useCart();
  const { pulseKey } = useBagFeedback();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
          className="flex flex-col items-start leading-none"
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
          <span className="mt-1 font-sans text-[9px] tracking-[0.24em] text-mist/60 uppercase">
            A daily return to yourself
          </span>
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
            className="inline-flex h-10 w-10 items-center justify-center text-bone hover:text-ignite transition-colors"
          >
            <Search className="h-4 w-4" strokeWidth={1.7} />
          </button>
          <Link
            to="/account"
            aria-label="Account"
            className="inline-flex h-10 w-10 items-center justify-center text-bone hover:text-ignite transition-colors"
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
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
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
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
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
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass border-t border-bone/10 md:hidden"
          >
            <Container className="py-8 flex flex-col gap-5">
              {menuLinks.map((l) => (
                <Link
                  key={l.href}
                  to={l.href}
                  className="font-serif text-3xl text-bone hover:text-ignite transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
