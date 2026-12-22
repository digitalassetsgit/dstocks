"use client";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/content/site";
import { GlassTile, type TileLogo, type Tint } from "./glass-tile";

const FAN: { logo: TileLogo; ticker: string; name: string; tint: Tint; r: number; y: number; x: number; z: number }[] = [
  { logo: "microsoft", ticker: "MSFT", name: "Microsoft", tint: "blue", r: -16, y: 40, x: -170, z: 1 },
  { logo: "apple", ticker: "AAPL", name: "Apple", tint: "blue", r: -7, y: 12, x: -88, z: 2 },
  { logo: "nvidia", ticker: "NVDA", name: "NVIDIA", tint: "blue", r: 0, y: 0, x: 0, z: 3 },
  { logo: "tesla", ticker: "TSLA", name: "Tesla", tint: "sky", r: 7, y: 12, x: 88, z: 2 },
  { logo: "amazon", ticker: "AMZN", name: "Amazon", tint: "sky", r: 16, y: 40, x: 170, z: 1 },
];

function Drift({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div animate={reduce ? undefined : { y: [0, -6, 0, 6, 0], rotate: [0, 1.5, 0, -1.5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}>
      {children}
    </motion.div>
  );
}

const rise = (reduce: boolean | null, i: number) =>
  reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: 0.08 * i } };

function Chip() {
  return (
    <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[.08em] text-white backdrop-blur-md">
      <span className="dot" aria-hidden />
      {hero.eyebrow}
    </span>
  );
}

/** Mobile hero: light page, chip, centered H1, sub, a fan of five glass DStock tiles, then the CTAs. */
export function MobileHero() {
  const reduce = useReducedMotion();
  return (
    <div className="relative flex flex-col items-center pt-[100px] text-center text-white">
      <motion.div {...rise(reduce, 0)}><Chip /></motion.div>
      <motion.h1 {...rise(reduce, 1)} id="hero-h-m" className="mt-5 text-[clamp(30px,8.6vw,38px)] font-bold leading-[1.08] tracking-[-1px]">
        {hero.headlineA} {hero.headlineB} <span className="bg-gradient-to-r from-white to-[#BFE6FF] bg-clip-text text-transparent">{hero.headlineEm}</span>
      </motion.h1>
      <motion.p {...rise(reduce, 2)} className="mt-3 text-[16px] leading-[1.55] text-white/90">{hero.sub}</motion.p>
      <div className="relative -mx-5 mt-4 h-[250px] w-[calc(100%+40px)] overflow-x-clip" role="img" aria-label="Example DStocks: MSFT.d, AAPL.d, NVDA.d, TSLA.d and AMZN.d">
        <div className="absolute left-1/2 top-8 h-0 w-0">
          {FAN.map((t, i) => (
            <motion.div key={t.ticker} className="absolute -ml-[64px]" style={{ left: t.x, zIndex: t.z }} initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.08 }}>
              <Drift delay={i * 0.7}>
                <div style={{ transform: `translateY(${t.y}px) rotate(${t.r}deg)` }}>
                  <GlassTile logo={t.logo} ticker={t.ticker} name={t.name} tint={t.tint} size={128} dark />
                </div>
              </Drift>
            </motion.div>
          ))}
        </div>
      </div>
      <motion.div {...rise(reduce, 4)} className="mt-7 flex w-full flex-col items-center gap-1">
        <a href={hero.primary.href} className="btn h-[52px] min-h-[52px] w-full bg-white text-navy shadow-[0_12px_32px_rgba(0,13,58,.35)] hover:bg-cool">{hero.primary.label}</a>
        <a href={hero.ghost.href} className="flex min-h-11 items-center px-3 text-[14px] font-semibold text-white underline-offset-4 hover:underline">{hero.ghost.label}</a>
      </motion.div>
      <p className="mt-1 text-[12px] leading-relaxed text-white/85">{hero.micro}</p>
    </div>
  );
}
