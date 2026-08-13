import { useEffect, useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useBagFeedback } from "@/components/feedback/BagFeedback";
import {
  Check,
  Loader2,
  MessageSquare,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  Pause,
  ZoomIn,
  Flame,
  Clock,
  Leaf,
  Feather,
  Hand,
  Sparkles,
  BookOpen,
  Cloud,
  HeartHandshake,
  Waves,
  Sunrise,
  Moon,
  Heart,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { supabase } from "@/integrations/supabase/client";
import { flavorList as staticFlavorList } from "@/data/products";
import candleHero from "@/assets/hero-match.jpg";
import candleJournal from "@/assets/journal-candle.jpg";
import candleTestimonial from "@/assets/testimonial-candle.jpg";
import candleSleep from "@/assets/candle-sleep.jpg";

const thumbs = [candleHero, candleTestimonial, candleJournal, candleSleep, candleHero];

const features = [
  { icon: Clock, top: "50+", label: "Hrs Burn" },
  { icon: Leaf, top: "Natural", label: "Soy Wax" },
  { icon: Feather, top: "Cotton", label: "Wick" },
  { icon: Hand, top: "Hand-Poured", label: "in Bangladesh" },
];

const journeyIcons = [Sparkles, HeartHandshake, Flame, Cloud, BookOpen];

const scentJourney = [
  { icon: Sparkles, label: "Top Note", notes: "Bergamot, Black Pepper, Cardamom" },
  { icon: HeartHandshake, label: "Heart Note", notes: "Leather, Jasmine, Violet" },
  { icon: Flame, label: "Base Note", notes: "Amber, Patchouli, Vetiver" },
  { icon: Cloud, label: "Emotion", notes: "Confidence, Mystery, Presence" },
  { icon: BookOpen, label: "Memory", notes: "Late nights, deep talks, old letters" },
];

const reviews = [
  {
    name: "Sarah M.",
    role: "A quiet returner",
    quote: "I light this before difficult conversations. It reminds me to breathe before I speak.",
    rating: 4.8,
    avatar: candleTestimonial,
  },
  {
    name: "Ayaan R.",
    role: "A quiet returner",
    quote: "My room became a place I wanted to return to.",
    rating: 4.9,
    avatar: candleJournal,
  },
  {
    name: "Meher N.",
    role: "A quiet returner",
    quote: "It's the first thing I pack when I travel. Home, in a jar.",
    rating: 4.9,
    avatar: candleSleep,
  },
];

const related = [
  { name: "Sleep Bliss", tagline: "For Deep Sleep", image: candleSleep },
  { name: "Rose Noir", tagline: "For Romance", image: candleJournal },
  { name: "Oud Silence", tagline: "For Focus", image: candleTestimonial },
  { name: "Lavender Fog", tagline: "For Calm", image: candleHero },
];

function FlameRating({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Flame
            key={i}
            className={`h-3.5 w-3.5 ${i < full ? "text-ignite" : "text-mist/25"}`}
            fill={i < full ? "currentColor" : "none"}
            strokeWidth={1.5}
          />
        ))}
      </div>
      <span className="font-mono text-[11px] text-mist/70">{value.toFixed(1)}/5</span>
    </div>
  );
}

export default function Product() {
  const { slug } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [flavorList, setFlavorList] = useState<any[]>(staticFlavorList);

  useEffect(() => {
    async function fetchProduct() {
      if (!slug) return;
      setLoading(true);
      
      try {
        const { data, error } = await supabase
          .from("products")
          .select(`
            *,
            product_images(*),
            categories(name),
            collections(name),
            product_tag_mappings(product_tags(name))
          `)
          .eq("slug", slug)
          .single();

        if (error) throw error;
        setProduct(data);

        // Fetch flavor list too
        const { data: flavors } = await supabase
          .from("flavor_list")
          .select("*")
          .order("sort_order", { ascending: true });
        
        if (flavors && flavors.length > 0) {
          setFlavorList(flavors);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  const detail = product;

  const productId = detail?.id ?? "noir";
  const productName = detail?.name ?? "Noir Cuir";
  const productTagline = detail?.tagline ?? "For the Bold Return";
  const productFragrance = detail?.fragrance ?? "Leather · Smoke · Amber";
  const productPrice = detail?.sale_price_bdt ?? detail?.price_bdt ?? 2800;
  const regularPrice = detail?.price_bdt ?? 2800;
  const hasSale = !!detail?.sale_price_bdt;
  const productDescription =
    detail?.description ??
    "Leather, smoke, and the memory of a library at midnight. Noir Cuir doesn't enter a room — it claims it. For evenings when you need to feel anchored.";
  
  const gallery = detail?.product_images?.length 
    ? detail.product_images.sort((a: any, b: any) => a.sort_order - b.sort_order).map((img: any) => img.image_url) 
    : thumbs;
    
  const featureList = detail?.product_features?.length
    ? detail.product_features.sort((a: any, b: any) => a.sort_order - b.sort_order).map((f: any, i: number) => ({ 
        top: f.top_label, 
        label: f.sub_label, 
        icon: features[i]?.icon ?? Clock 
      }))
    : features;

  const journey = detail?.product_scent_journey?.length
    ? detail.product_scent_journey.sort((a: any, b: any) => a.sort_order - b.sort_order).map((s: any, i: number) => ({ 
        label: s.label, 
        notes: s.notes, 
        icon: journeyIcons[i] ?? Sparkles 
      }))
    : scentJourney;

  const priceLabel = `BDT ${productPrice.toLocaleString("en-US")}`;
  const regularPriceLabel = `BDT ${regularPrice.toLocaleString("en-US")}`;

  const [activeThumb, setActiveThumb] = useState(0);
  const [qty, setQty] = useState(1);
  const [reviewIdx, setReviewIdx] = useState(0);
  const { add } = useCart();
  const { notify } = useBagFeedback();
  const nav = useNavigate();
  const [addState, setAddState] = useState<"idle" | "adding" | "added">("idle");
  const addToBag = (goToBag = false) => {
    if (addState !== "idle") return;
    setAddState("adding");
    window.setTimeout(() => {
      add({
        id: productId,
        name: productName,
        fragrance: productFragrance,
        priceBDT: productPrice,
        image: gallery[0],
        qty,
      });
      notify({ productName });
      setAddState("added");
      if (goToBag) {
        window.setTimeout(() => nav("/bag"), 500);
        return;
      }
      window.setTimeout(() => setAddState("idle"), 2000);
    }, 550);
  };

  const logWhatsAppInquiry = async () => {
    try {
      await supabase.from("inquiries").insert({
        product_name: productName,
        price_bdt: productPrice,
        quantity: qty,
        status: 'New',
        message: 'WhatsApp Inquiry from Product Detail Page'
      });
      const whatsappUrl = `https://wa.me/8801300444976?text=${encodeURIComponent(`Hello Enkindle, I'd like to order ${qty}x ${productName}.`)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("Error logging inquiry:", err);
    }
  };

  return (
    <>
      {detail && (
        <Helmet>
          <title>{detail.seoTitle ?? `${detail.name} | Enkindle`}</title>
          {detail.seoDescription && <meta name="description" content={detail.seoDescription} />}
          {detail.seoKeywords && <meta name="keywords" content={detail.seoKeywords} />}
          <meta property="og:title" content={detail.seoTitle ?? detail.name} />
          {detail.seoDescription && <meta property="og:description" content={detail.seoDescription} />}
          <meta property="og:type" content="product" />
          <meta name="twitter:card" content="summary_large_image" />
          <link rel="canonical" href={`/product/${detail.slug}`} />
        </Helmet>
      )}

      {/* HERO / PRODUCT SECTION */}
      <section className="relative max-w-full overflow-x-hidden bg-ink pt-28 md:pt-32">
        <Container className="!px-0 md:!px-10 lg:!px-16">
          <div className="grid w-full min-w-0 max-w-full gap-10 md:grid-cols-[minmax(0,42%)_minmax(0,58%)] md:gap-12 lg:gap-16">
            {/* LEFT — Gallery */}
            <div className="relative min-w-0 max-w-full">
              {/* Small-batch pill (desktop only, over image) */}
              <div className="hidden md:block absolute left-6 top-6 z-20">
                <span className="inline-flex items-center gap-2 rounded-full bg-morocco px-4 py-2 font-sans text-[10px] uppercase tracking-sanctuary text-bone shadow-[0_0_24px_rgba(229,56,52,0.35)]">
                  Small Batch <span className="text-bone/60">·</span> Hand Poured
                </span>
              </div>

              {/* Gallery: vertical thumbs (desktop) + hero image */}
              <div className="w-full min-w-0 max-w-full md:flex md:items-start md:gap-4">
                {/* Vertical thumbnail rail — desktop only */}
                <div className="hidden md:flex flex-col gap-3 shrink-0">
                  {gallery.map((src: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => setActiveThumb(i)}
                      className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border transition-all duration-500 lg:h-24 lg:w-24 ${
                        activeThumb === i
                          ? "border-ignite shadow-[0_0_22px_rgba(229,56,52,0.55)]"
                          : "border-bone/10 hover:border-ignite/50 hover:shadow-[0_0_18px_rgba(229,56,52,0.35)]"
                      }`}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>

                {/* Hero image */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative w-full min-w-0 max-w-full flex-1 overflow-hidden md:rounded-3xl bg-[#050b0b]"
                >
                  <div className="relative aspect-[4/5] w-full max-w-full">
                    <motion.img
                      key={activeThumb}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      src={gallery[activeThumb] ?? gallery[0]}
                      alt={`${productName} candle`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(229,56,52,0.18),transparent_60%)]" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/60" />
                  </div>

                  {/* Vertical floating controls */}
                  <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex">
                    {[
                      { icon: RotateCcw, label: "360°" },
                      { icon: Pause, label: "Pause" },
                      { icon: ZoomIn, label: "Zoom" },
                    ].map(({ icon: Icon, label }: { icon: any, label: string }) => (
                      <button
                        key={label}
                        className="glass group/tool flex h-14 w-14 flex-col items-center justify-center rounded-full border border-bone/15 text-mist/80 transition-all duration-500 hover:border-ignite/60 hover:text-bone hover:shadow-[0_0_22px_rgba(229,56,52,0.45)]"
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                        <span className="mt-1 font-sans text-[8px] uppercase tracking-widest">{label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Mobile horizontal thumbnails */}
              <div className="mt-5 flex w-full min-w-0 max-w-full gap-3 overflow-x-auto px-6 pb-1 scrollbar-none md:hidden">
                {gallery.map((src: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveThumb(i)}
                    className={`relative aspect-square h-20 w-20 shrink-0 overflow-hidden rounded-lg border transition-all duration-500 ${
                      activeThumb === i
                        ? "border-ignite shadow-[0_0_22px_rgba(229,56,52,0.55)]"
                        : "border-bone/10 hover:border-bone/40"
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>


              {/* Premium details bar */}
              <div className="mt-6 hidden md:block">
                <div className="rounded-2xl border border-bone/10 bg-cosmos/30 p-6">
                  <div className="grid grid-cols-4 gap-4">
                    {featureList.map(({ icon: Icon, top, label }: { icon: any, top: string, label: string }) => (
                      <div key={label} className="flex flex-col items-center text-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ignite/40 bg-ink/60">
                          <Icon className="h-5 w-5 text-ignite" strokeWidth={1.4} />
                        </span>
                        <span className="mt-3 font-sans text-[11px] uppercase tracking-widest text-bone leading-tight">
                          {top}
                        </span>
                        <span className="font-sans text-[10px] uppercase tracking-widest text-mist/60 leading-tight">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT — Info */}
            <div className="w-full min-w-0 max-w-full px-6 md:px-0">
              {/* Breadcrumb + wishlist */}
              <div className="flex items-start justify-between gap-4">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-wider text-mist/60"
                >
                  <Link to="/" className="hover:text-bone transition-colors">Home</Link>
                  <ChevronRight className="h-3 w-3 text-mist/40" />
                  <Link to="/collection" className="hover:text-bone transition-colors">Collection</Link>
                  <ChevronRight className="h-3 w-3 text-mist/40" />
                  <span className="text-bone">{productName}</span>
                </nav>
                <button
                  aria-label="Save to wishlist"
                  className="text-mist/70 transition-colors hover:text-ignite"
                >
                  <Heart className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Title */}
              <h1 className="mt-6 max-w-[22ch] font-serif text-bone tracking-[-0.01em] leading-[1.12] text-left text-pretty [text-wrap:balance] [font-size:clamp(1.75rem,5.2vw,2.75rem)] md:leading-[1.08]">
                {productName}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-morocco/90 px-4 py-2 font-sans text-[11px] uppercase tracking-wider text-bone">
                  {productTagline}
                </span>
                {detail?.is_new_arrival && (
                  <span className="inline-flex items-center rounded-full bg-ignite/20 border border-ignite/30 px-4 py-2 font-sans text-[11px] uppercase tracking-wider text-ignite">
                    New Arrival
                  </span>
                )}
                {detail?.is_best_seller && (
                  <span className="inline-flex items-center rounded-full bg-mist/10 border border-mist/20 px-4 py-2 font-sans text-[11px] uppercase tracking-wider text-mist">
                    Best Seller
                  </span>
                )}
              </div>

              {/* Features — mobile: horizontal snap strip. Desktop uses top bar. */}
              <div className="mt-10 w-full min-w-0 max-w-full md:hidden">
                <div className="grid w-full min-w-0 max-w-full grid-cols-2 gap-3">
                  {featureList.map(({ icon: Icon, top, label }: { icon: any, top: string, label: string }) => (
                    <div
                      key={label}
                      className="flex h-[96px] min-w-0 max-w-full flex-col items-center justify-center gap-2 rounded-2xl border border-bone/10 bg-ink/50 px-3 text-center backdrop-blur-md"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ignite/40 bg-ink/60">
                        <Icon className="h-4 w-4 text-ignite" strokeWidth={1.5} />
                      </span>
                      <div className="flex min-w-0 max-w-full flex-col items-center leading-tight">
                        <span className="max-w-full break-words font-sans text-[11px] uppercase tracking-widest text-bone">
                          {top}
                        </span>
                        <span className="mt-0.5 max-w-full break-words font-sans text-[10px] uppercase tracking-widest text-mist/60">
                          {label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex items-baseline gap-4 md:mt-6">
                <p className="font-serif font-medium text-bone leading-none text-[42px] md:text-[2.5rem]">{priceLabel}</p>
                {hasSale && (
                  <p className="font-serif text-[18px] text-mist/40 line-through decoration-ignite/40">{regularPriceLabel}</p>
                )}
              </div>

              {/* Add to Ritual */}
              <div className="mt-10 md:mt-8">
                <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/70">
                  Add to Ritual
                </p>
                <div className="mt-5 flex w-full min-w-0 max-w-full flex-row items-stretch gap-2.5 md:mt-4 md:gap-3">
                  <div className="flex h-12 w-[112px] shrink-0 items-center justify-between rounded-full border border-bone/15 bg-ink/40 px-1 backdrop-blur-md md:h-auto md:min-h-[52px] md:w-auto md:gap-6 md:px-5 md:py-3">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-mist/80 transition-colors hover:text-ignite md:h-8 md:w-8"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-serif text-lg text-bone tabular-nums">{qty}</span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => setQty((q) => q + 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-mist/80 transition-colors hover:text-ignite md:h-8 md:w-8"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => addToBag(false)}
                    disabled={addState !== "idle"}
                    aria-live="polite"
                    className="group/add relative inline-flex h-[52px] min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-morocco px-4 font-sans text-[13px] uppercase tracking-wider text-bone transition-all duration-500 hover:bg-ignite hover:shadow-[0_0_32px_rgba(229,56,52,0.55)] disabled:cursor-default disabled:hover:bg-morocco disabled:hover:shadow-none md:h-auto md:min-h-[52px] md:gap-3 md:px-8 md:text-[13px]"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {addState === "adding" ? (
                        <motion.span key="a" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="inline-flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} /> Adding…
                        </motion.span>
                      ) : addState === "added" ? (
                        <motion.span key="d" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="inline-flex items-center gap-2">
                          <Check className="h-4 w-4" strokeWidth={2.2} /> Added
                        </motion.span>
                      ) : (
                        <motion.span key="i" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="inline-flex items-center gap-2">
                          Add to Ritual
                          <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover/add:translate-x-1" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                  <button
                    onClick={logWhatsAppInquiry}
                    className="group/wa relative inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-bone/15 bg-ink/40 text-mist/80 transition-all duration-500 hover:border-ignite hover:text-ignite hover:shadow-[0_0_24px_rgba(229,56,52,0.3)] md:h-[52px] md:w-[52px]"
                    aria-label="Order via WhatsApp"
                  >
                    <MessageSquare className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-6 text-center md:mt-4 md:text-left">
                  <Link
                    to="/collection"
                    className="inline-flex min-h-[44px] items-center justify-center font-sans text-[12px] uppercase tracking-wider text-mist/70 underline-offset-4 hover:text-ignite hover:underline md:text-[11px]"
                  >
                    Explore other moods
                  </Link>
                </div>
              </div>





              {/* Scent Journey & Why Enkindle Exists */}
              <div className="mt-12 grid gap-12 lg:grid-cols-2">
                <div className="rounded-3xl border border-bone/10 bg-cosmos/40 p-8 backdrop-blur-md">
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                    Scent Journey
                  </p>

                  <ul className="relative mt-8 space-y-8">
                    <span className="absolute left-[22px] top-3 bottom-3 w-px bg-gradient-to-b from-ignite/60 via-ignite/25 to-transparent" />
                    {journey.map(({ icon: Icon, label, notes }: { icon: any, label: string, notes: string }, i: number) => (
                      <motion.li
                        key={label}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.08 }}
                        className="relative flex items-start gap-5"
                      >
                        <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ignite/50 bg-ink shadow-[0_0_18px_rgba(229,56,52,0.35)]">
                          <Icon className="h-5 w-5 text-ignite" strokeWidth={1.6} />
                        </span>
                        <div className="pt-1">
                          <p className="font-serif text-[18px] text-bone leading-none">{label}</p>
                          <p className="mt-1.5 font-sans text-[13px] text-mist/75 leading-relaxed">{notes}</p>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-bone/10 bg-cosmos/40 p-8 backdrop-blur-md flex flex-col justify-center">
                  <div className="flex-1">
                    <h3 className="font-serif text-3xl text-bone leading-tight uppercase tracking-tight">
                      Why Enkindle <br /> Exists.
                    </h3>
                    <p className="mt-6 font-sans text-[15px] text-mist/80 leading-relaxed max-w-lg">
                      In a world that moves too fast, we create space for you to slow down. Enkindle is our love letter to quiet evenings, soft rituals, and the return to your truest self.
                    </p>
                    <p className="mt-8 font-serif italic text-ignite text-sm">
                      — Founder's Note
                    </p>
                  </div>
                </div>
              </div>

              {/* Ritual Guide & Premium Details */}
              <div className="mt-12 grid gap-12 lg:grid-cols-2">
                <div className="rounded-3xl border border-bone/10 bg-cosmos/40 p-8 backdrop-blur-md">
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                    Ritual Guide
                  </p>
                  <div className="mt-8 grid grid-cols-3 gap-3 md:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
                    {[
                      { icon: Sunrise, label: "Morning" },
                      { icon: Moon, label: "Evening" },
                      { icon: BookOpen, label: "Reading" },
                      { icon: Pause, label: "Bath" },
                      { icon: Waves, label: "Rain" },
                      { icon: Heart, label: "Meditation" }
                    ].map((ritual) => (
                      <div key={ritual.label} className="flex flex-col items-center justify-center p-3 rounded-xl border border-bone/5 bg-ink/40 group hover:border-ignite/30 transition-colors">
                        <ritual.icon className="h-5 w-5 text-mist/40 group-hover:text-ignite transition-colors" strokeWidth={1.5} />
                        <span className="mt-2 font-sans text-[8px] uppercase tracking-widest text-mist/60">{ritual.label}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 font-sans text-[11px] text-mist/40 italic">
                    Choose a ritual to see how Enkindle moves with your moment.
                  </p>
                </div>

                <div className="rounded-3xl border border-bone/10 bg-cosmos/40 p-8 backdrop-blur-md">
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                    Premium Details
                  </p>
                  <div className="mt-10 relative">
                    <div className="absolute top-6 left-0 right-0 h-px bg-bone/10" />
                    <div className="relative flex justify-between gap-4">
                      {featureList.map(({ icon: Icon, top, label }: { icon: any, top: string, label: string }) => (
                        <div key={label} className="flex flex-col items-center text-center">
                          <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-ignite/30 bg-ink shadow-[0_0_12px_rgba(229,56,52,0.2)]">
                            <Icon className="h-4 w-4 text-ignite" strokeWidth={1.5} />
                          </span>
                          <span className="mt-4 font-sans text-[9px] uppercase tracking-widest text-bone leading-tight">{top}</span>
                          <span className="mt-1 font-sans text-[8px] uppercase tracking-widest text-mist/40 leading-tight">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>


            </div>
          </div>
        </Container>
      </section>

      {/* PRODUCT DESCRIPTION — full width */}
      <section className="bg-ink pt-12 md:pt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
            <div className="space-y-8">
              <p className="font-sans text-mist leading-[1.75] text-[17px] md:text-[18px] md:leading-[1.8]">
                {productDescription}
              </p>
              {detail?.why_you_love_it && (
                <div className="rounded-3xl border border-bone/10 bg-cosmos/30 p-8">
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite mb-4">
                    Why You'll Love It
                  </p>
                  <p className="font-sans text-mist/80 leading-[1.75] text-[16px]">
                    {detail.why_you_love_it}
                  </p>
                </div>
              )}
            </div>
            
            <div className="space-y-8">
              {detail?.care_instructions && (
                <div className="rounded-2xl border border-bone/5 bg-ink/40 p-6">
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/40 mb-4">
                    Care Instructions
                  </p>
                  <p className="font-sans text-[13px] text-mist/60 leading-relaxed italic">
                    {detail.care_instructions}
                  </p>
                </div>
              )}
              {detail?.usage_instructions && (
                <div className="rounded-2xl border border-bone/5 bg-ink/40 p-6">
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/40 mb-4">
                    Ritual Guide
                  </p>
                  <p className="font-sans text-[13px] text-mist/60 leading-relaxed">
                    {detail.usage_instructions}
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
      {detail?.fragranceMood && (
        <section className="bg-ink pb-12">
          <Container>
            <div className="mt-8">
              <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                Fragrance Mood
              </p>
              <p className="mt-3 font-sans text-mist/80 leading-[1.75] text-[16px] md:text-[17px] md:leading-[1.8]">
                {detail.fragranceMood}
              </p>
            </div>
          </Container>
        </section>
      )}



      {/* FLAVOR LIST SECTION */}
      <section className="bg-ink pb-12 md:pb-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-bone/10 bg-gradient-to-b from-cosmos/40 to-ink/60 p-8 md:p-12"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-bone/10 pb-8">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-ignite mb-3">
                  The Olfactory Selection
                </p>
                <h2 className="font-serif text-bone text-4xl md:text-5xl lg:text-6xl tracking-tight">
                  𝑭𝒍𝒂𝒗𝒐𝒓 𝑳𝒊𝒔𝒕
                </h2>
              </div>
              <div className="hidden md:block">
                <Waves className="h-10 w-10 text-mist/20" strokeWidth={1} />
              </div>
            </div>

            <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
              {flavorList.map((flavor, index) => (
                <motion.div
                  key={flavor.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group flex items-start gap-6 py-4 border-b border-bone/5 last:border-0"
                >
                  <span className="font-sans text-xs text-ignite/60 mt-1.5 shrink-0">
                    {String(flavor.id).padStart(2, '0')}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-serif text-2xl text-bone group-hover:text-ignite transition-colors duration-500 flex flex-col gap-1">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-mist/40 font-sans">Niche</span>
                      {flavor.name}
                    </h3>
                    <p className="font-serif text-lg text-mist/70 leading-relaxed italic">
                      {flavor.notes}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* WHY YOU'LL LOVE IT / SPECIFICATIONS / PERFECT FOR */}
      {(detail?.highlights || detail?.specs || detail?.perfectFor) && (
        <section className="bg-ink pt-4 pb-4 md:pt-10">
          <Container>
            <div className="grid gap-5 md:grid-cols-2">
              {detail?.highlights && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7 }}
                  className="rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/30 to-ink/60 p-7"
                >
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                    Why You'll Love It
                  </p>
                  <ul className="mt-6 space-y-4">
                    {detail.highlights?.map((h: string) => (
                      <li key={h} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-ignite" strokeWidth={2} />
                        <span className="font-sans text-[15px] text-mist/85 leading-[1.6]">{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {detail?.specs && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/30 to-ink/60 p-7"
                >
                  <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                    Product Specifications
                  </p>
                  <dl className="mt-6 divide-y divide-bone/10">
                    {detail.product_specs?.sort((a: any, b: any) => a.sort_order - b.sort_order).map((s: any) => (
                      <div key={s.label} className="flex flex-wrap items-baseline justify-between gap-3 py-3.5">
                        <dt className="font-sans text-[11px] uppercase tracking-wider text-mist/60">
                          {s.label}
                        </dt>
                        <dd className="min-w-0 font-serif text-[17px] text-bone md:text-right">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              )}
            </div>

            {detail?.perfectFor && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="mt-5 rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/30 to-ink/60 p-7"
              >
                <p className="font-sans text-[10px] uppercase tracking-sanctuary text-ignite">
                  Perfect For
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {detail.product_perfect_for?.sort((a: any, b: any) => a.sort_order - b.sort_order).map((p: any) => (
                    <span
                      key={p}
                      className="rounded-full border border-bone/15 bg-ink/40 px-4 py-2 font-sans text-[12px] uppercase tracking-wider text-bone/90 backdrop-blur-md"
                    >
                      {p.item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </Container>
        </section>
      )}

      {/* REVIEWS */}
      <section className="bg-ink py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6">
            <h2 className="whitespace-nowrap font-serif text-bone [font-size:clamp(1.5rem,6.5vw,2.5rem)]">
              Loved by quiet souls
            </h2>
            <div className="flex items-center gap-3">
              <Flame className="h-5 w-5 text-ignite" fill="currentColor" strokeWidth={1.5} />
              <span className="font-serif text-xl text-ignite">4.9</span>
              <span className="font-sans text-[11px] uppercase tracking-wider text-mist/50">
                / 5.0
              </span>
            </div>
          </div>

          <div className="relative mt-10">
            <div className="grid gap-5 md:grid-cols-3">
              {reviews.map((r, i) => (
                <motion.article
                  key={r.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className={`rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/30 to-ink/60 p-7 md:p-7 ${
                    i !== reviewIdx ? "hidden md:block" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img src={r.avatar} alt="" className="h-12 w-12 rounded-full object-cover md:h-11 md:w-11" />
                    <div>
                      <p className="font-serif text-xl text-bone leading-none md:text-lg">{r.name}</p>
                      <p className="mt-1.5 font-sans text-[12px] uppercase tracking-wider text-mist/60 md:text-[11px]">
                        {r.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-6 font-serif italic text-mist/85 leading-[1.7] text-[17px] md:mt-5 md:text-[15px] md:leading-relaxed">
                    "{r.quote}"
                  </p>
                  <div className="mt-6 border-t border-bone/10 pt-4">
                    <FlameRating value={r.rating} />
                  </div>
                </motion.article>
              ))}
            </div>

            {/* mobile controls */}
            <div className="mt-6 flex items-center justify-center gap-4 md:hidden">
              <button
                aria-label="Previous review"
                onClick={() => setReviewIdx((i) => (i === 0 ? reviews.length - 1 : i - 1))}
                className="glass flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone hover:border-ignite/60 hover:text-ignite transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-[11px] tracking-widest text-mist/50">
                {reviewIdx + 1} / {reviews.length}
              </span>
              <button
                aria-label="Next review"
                onClick={() => setReviewIdx((i) => (i + 1) % reviews.length)}
                className="glass flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone hover:border-ignite/60 hover:text-ignite transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 text-center md:text-right">
            <a
              href="#"
              className="group/wr inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-wider text-ignite hover:text-bone transition-colors"
            >
              Write Your Ritual
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover/wr:translate-x-1" />
            </a>
          </div>
        </Container>
      </section>

      {/* CONTINUE THE RITUAL */}
      <section className="bg-ink pb-24 md:pb-32">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-bone [font-size:clamp(1.75rem,4vw,2.5rem)]">
                Continue the Ritual
              </h2>
              <p className="mt-2 font-sans text-[13px] text-mist/60">
                Other atmospheres waiting for you.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <button
                aria-label="Previous"
                className="glass flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone hover:border-ignite/60 hover:text-ignite transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                aria-label="Next"
                className="glass flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone hover:border-ignite/60 hover:text-ignite transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
            {related.map((p, i) => (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.08 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-bone/10 bg-gradient-to-b from-cosmos/30 to-ink/60 transition-all duration-500 hover:-translate-y-1 hover:border-ignite/40 hover:shadow-[0_20px_60px_-20px_rgba(229,56,52,0.45)]"
              >
                <div className="relative aspect-[3/4] overflow-hidden sm:aspect-[4/5]">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-5">
                  <h3 className="font-serif text-bone leading-tight [font-size:clamp(1.35rem,5vw,1.5rem)]">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 font-sans text-[13px] text-mist/70 sm:text-[12px]">{p.tagline}</p>
                  <div className="mt-3 h-px w-8 bg-ignite" />
                  <div className="mt-auto pt-5">
                    <button className="group/rl inline-flex min-h-[44px] items-center gap-2 rounded-full font-sans text-[12px] uppercase tracking-wider text-ignite hover:text-bone transition-colors sm:min-h-0 sm:text-[11px]">
                      Begin this Ritual
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover/rl:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Spacer so sticky bar never overlaps content on mobile */}
      <div aria-hidden className="h-20 md:hidden" />

      {/* MOBILE STICKY CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 w-full max-w-full overflow-hidden border-t border-bone/10 bg-ink/95 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="flex w-full min-w-0 max-w-full items-center gap-3">
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="font-sans text-[10px] uppercase tracking-wider text-mist/60">{productName}</span>
            <span className="mt-0.5 font-serif text-[22px] font-medium text-bone leading-none">{priceLabel}</span>
          </div>
          <button
            onClick={() => addToBag(true)}
            disabled={addState !== "idle"}
            className="group/mcta ml-auto inline-flex h-12 min-h-[48px] min-w-0 max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-morocco px-5 font-sans text-[12px] uppercase tracking-wider text-bone hover:bg-ignite transition-all duration-500 disabled:hover:bg-morocco"
          >
            <AnimatePresence mode="wait" initial={false}>
              {addState === "adding" ? (
                <motion.span key="ma" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} /> Adding…
                </motion.span>
              ) : addState === "added" ? (
                <motion.span key="md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4" strokeWidth={2.2} /> Added
                </motion.span>
              ) : (
                <motion.span key="mi" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  Add to Ritual
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover/mcta:translate-x-1" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
      </div>
    </>
  );
}
  );
}
