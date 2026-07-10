import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

type ToastPayload = {
  title?: string;
  productName: string;
};

type Ctx = {
  notify: (p: ToastPayload) => void;
  pulseKey: number;
};

const BagCtx = createContext<Ctx | null>(null);

export function BagFeedbackProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<(ToastPayload & { key: number }) | null>(null);
  const [pulseKey, setPulseKey] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => setToast(null), []);

  const notify = useCallback((p: ToastPayload) => {
    setPulseKey((k) => k + 1);
    setToast({ ...p, key: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3800);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [toast]);

  const value = useMemo(() => ({ notify, pulseKey }), [notify, pulseKey]);

  return (
    <BagCtx.Provider value={value}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 top-24 z-[70] flex justify-center px-4 md:inset-x-auto md:right-8 md:top-28 md:justify-end md:px-0"
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.key}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-bone/10 bg-dark/85 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
              role="status"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-morocco" />
              <div className="flex items-start gap-3 px-5 py-4 pl-6">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-morocco/15 ring-1 ring-morocco/40">
                  <Check className="h-4 w-4 text-ignite" strokeWidth={2.2} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-[11px] uppercase tracking-wider text-bone">
                    Added to your Sanctuary Bag
                  </p>
                  <p className="mt-1 font-serif text-[15px] leading-snug text-bone/85">
                    <span className="text-bone">{toast.productName}</span> has been added successfully.
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    <Link
                      to="/bag"
                      onClick={dismiss}
                      className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-sanctuary text-bone hover:text-ignite transition-colors"
                    >
                      <ShoppingBag className="h-3 w-3" strokeWidth={1.7} />
                      View Bag
                    </Link>
                    <button
                      onClick={dismiss}
                      className="font-sans text-[10px] uppercase tracking-sanctuary text-mist/70 hover:text-bone transition-colors"
                    >
                      Continue Exploring
                    </button>
                  </div>
                </div>
                <button
                  aria-label="Dismiss"
                  onClick={dismiss}
                  className="-mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center text-mist/60 hover:text-bone transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <motion.span
                key={`bar-${toast.key}`}
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 3.8, ease: "linear" }}
                style={{ transformOrigin: "left" }}
                className="block h-[1.5px] w-full bg-morocco/60"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </BagCtx.Provider>
  );
}

export function useBagFeedback() {
  const c = useContext(BagCtx);
  if (!c) throw new Error("useBagFeedback must be used within BagFeedbackProvider");
  return c;
}
