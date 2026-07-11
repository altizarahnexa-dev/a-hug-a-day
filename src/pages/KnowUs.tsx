import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Facebook, Instagram, MessageCircle, Globe, Music2 } from "lucide-react";
import logoAsset from "@/assets/enkindle-logo.png.asset.json";

type Social = {
  name: string;
  subtitle: string;
  url: string;
  Icon: typeof Facebook;
};

const socials: Social[] = [
  { name: "Facebook", subtitle: "Join our candle community", url: "https://www.facebook.com/enkindlecandle", Icon: Facebook },
  { name: "Instagram", subtitle: "Daily rituals & quiet moments", url: "https://www.instagram.com/enkindlecandle", Icon: Instagram },
  { name: "TikTok", subtitle: "Behind the ritual", url: "https://www.tiktok.com/@myenkindle", Icon: Music2 },
  { name: "WhatsApp", subtitle: "Talk with our team", url: "https://wa.me/8801300444976", Icon: MessageCircle },
  { name: "Website", subtitle: "Visit our sanctuary", url: "https://myenkindlecandle.com/", Icon: Globe },
];

export default function KnowUs() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-ink text-bone">
      <Helmet>
        <title>KNOW ENKINDLE | ENKINDLE</title>
        <meta
          name="description"
          content="Connect with ENKINDLE on Facebook, Instagram, TikTok, WhatsApp and our official website."
        />
        <link rel="canonical" href="https://myenkindlecandle.com/know_us" />
        <meta property="og:title" content="KNOW ENKINDLE | ENKINDLE" />
        <meta
          property="og:description"
          content="Connect with ENKINDLE on Facebook, Instagram, TikTok, WhatsApp and our official website."
        />
        <meta property="og:url" content="https://myenkindlecandle.com/know_us" />
        <meta property="og:type" content="website" />
      </Helmet>

      <main className="relative min-h-screen w-full pb-20 pt-16 sm:pt-20 md:pt-24">
        {/* Ambient smoke / ember wash */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(163,30,34,0.22),transparent_65%)]" />
          <div className="absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(73,17,17,0.55),transparent_70%)]" />
          <div className="absolute inset-0 noise opacity-60" />
        </div>

        <div className="relative mx-auto w-full max-w-2xl px-5 sm:px-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center"
          >
            <img
              src={logoAsset.url}
              alt="ENKINDLE"
              width={360}
              height={72}
              className="block h-[44px] sm:h-[56px] md:h-[64px] w-auto object-contain select-none"
              draggable={false}
            />
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10 text-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ignite">
              Connect with us
            </p>
            <h1 className="mt-4 font-serif tracking-tight text-bone leading-[1.05] break-words [font-size:clamp(2rem,9vw,3.75rem)]">
              KNOW ENKINDLE
            </h1>
            <p className="mx-auto mt-4 max-w-md font-serif italic text-mist/70 leading-relaxed [font-size:clamp(0.95rem,3.6vw,1.1rem)]">
              Wherever your ritual continues, we would love to meet you there.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 sm:mt-12 w-full overflow-hidden rounded-2xl border border-bone/10 bg-gradient-to-b from-cosmos/40 via-ink/60 to-ink/40 p-4 sm:p-6 md:p-10 backdrop-blur-xl"
            style={{
              boxShadow:
                "0 30px 80px -40px rgba(0,0,0,0.9), inset 0 1px 0 rgba(244,242,242,0.06)",
            }}
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
              }}
              className="flex flex-col gap-3 sm:gap-4"
            >
              {socials.map(({ name, subtitle, url, Icon }) => (
                <motion.li
                  key={name}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                >
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} — ${subtitle}`}
                    className="group relative flex min-h-[64px] w-full items-center gap-3 sm:gap-4 rounded-2xl border border-bone/10 bg-[rgba(73,17,17,0.35)] px-3 sm:px-4 md:px-6 py-3 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-morocco/60 hover:bg-[rgba(73,17,17,0.55)] hover:shadow-[0_18px_50px_-20px_rgba(163,30,34,0.55),0_0_0_1px_rgba(163,30,34,0.35)]"
                  >
                    <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-bone/10 bg-ink/60 text-bone transition-colors duration-500 group-hover:border-morocco/60 group-hover:text-ignite">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col text-left">
                      <span className="font-serif text-base sm:text-lg md:text-xl text-bone leading-tight">
                        {name}
                      </span>
                      <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-mist/60 leading-snug break-words">
                        {subtitle}
                      </span>
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-bone/10 text-mist/70 transition-all duration-500 group-hover:border-morocco/60 group-hover:text-ignite group-hover:rotate-[8deg]">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <p className="mt-8 text-center font-serif italic text-mist/60 text-sm md:text-base">
              A quiet hello, whenever you're ready.
            </p>
          </motion.div>

          <p className="mt-10 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-mist/40">
            © {new Date().getFullYear()} ENKINDLE
          </p>
        </div>
      </main>
    </div>
  );
}
