import { motion, useReducedMotion } from "framer-motion";

const sizes = {
  sm: { w: 40, h: 60, wick: 24 },
  md: { w: 60, h: 90, wick: 32 },
  lg: { w: 120, h: 200, wick: 48 },
};

export default function Flame({ size = "md" }: { size?: keyof typeof sizes }) {
  const s = sizes[size];
  const reduce = useReducedMotion();

  return (
    <div
      className="relative"
      style={{ width: s.w * 2, height: s.h * 2 }}
      aria-hidden
    >
      {/* Warm glow halo */}
      <div
        className="absolute inset-0 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(229,56,52,0.55), rgba(163,30,34,0.25) 40%, transparent 70%)",
        }}
      />
      {/* Flame */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        animate={
          reduce
            ? undefined
            : { scaleY: [1, 1.08, 0.96, 1.05, 1], scaleX: [1, 0.96, 1.04, 0.98, 1] }
        }
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "50% 100%" }}
      >
        <svg width={s.w} height={s.h} viewBox="0 0 60 100" fill="none">
          <defs>
            <radialGradient id="flame-core" cx="50%" cy="70%" r="50%">
              <stop offset="0%" stopColor="#F4F2F2" />
              <stop offset="35%" stopColor="#E53834" />
              <stop offset="80%" stopColor="#A31E22" />
              <stop offset="100%" stopColor="#491111" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M30 4 C 44 30, 56 48, 50 68 C 46 84, 36 96, 30 96 C 24 96, 14 84, 10 68 C 4 48, 16 30, 30 4 Z"
            fill="url(#flame-core)"
          />
        </svg>
      </motion.div>
      {/* Wick */}
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-dark"
        style={{ width: 2, height: s.wick, top: `calc(50% + ${s.h * 0.4}px)` }}
      />
    </div>
  );
}
