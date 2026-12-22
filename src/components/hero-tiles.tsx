"use client";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { GlassTile, type TileLogo, type Tint } from "./glass-tile";

// Layered stack with depth: back tiles smaller and dimmer, front tile largest. depth drives parallax strength.
const STACK: { logo: TileLogo; ticker: string; name: string; tint: Tint; angle?: boolean; size: number; x: number; y: number; depth: number; o: number }[] = [
  { logo: "microsoft", ticker: "MSFT", name: "Microsoft", tint: "sky", size: 108, x: 330, y: 500, depth: 0.3, o: 0.9 },
  { logo: "amazon", ticker: "AMZN", name: "Amazon", tint: "sky", size: 120, x: 470, y: 430, depth: 0.35, o: 0.9 },
  { logo: "nvidia", ticker: "NVDA", name: "NVIDIA", tint: "blue", angle: true, size: 165, x: 420, y: 70, depth: 0.55, o: 1 },
  { logo: "tesla", ticker: "TSLA", name: "Tesla", tint: "blue", angle: true, size: 195, x: 270, y: 170, depth: 0.75, o: 1 },
  { logo: "apple", ticker: "AAPL", name: "Apple", tint: "blue", angle: true, size: 240, x: 90, y: 270, depth: 1, o: 1 },
];

function Layer({ t, i, mx, my }: { t: (typeof STACK)[number]; i: number; mx: ReturnType<typeof useSpring>; my: ReturnType<typeof useSpring> }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const px = useTransform(mx, (v) => (reduce ? 0 : v * 28 * t.depth));
  const py = useTransform([my, scrollY] as const, ([v, s]: number[]) => (reduce ? 0 : v * 22 * t.depth - s * 0.12 * t.depth));
  return (
    <motion.div className="absolute" style={{ left: t.x, top: t.y, x: px, y: py, zIndex: i, opacity: t.o }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.1 }}
      >
        <motion.div animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 6 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}>
          <GlassTile logo={t.logo} ticker={t.ticker} name={t.name} tint={t.tint} angle={t.angle} size={t.size} dark />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroTiles() {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useSpring(rx, { stiffness: 60, damping: 18 });
  const my = useSpring(ry, { stiffness: 60, damping: 18 });
  return (
    <div
      className="relative h-[640px] w-[600px]"
      role="img"
      aria-label="Example DStocks as glass tiles: AAPL.d, TSLA.d, NVDA.d, MSFT.d and AMZN.d"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        rx.set((e.clientX - r.left) / r.width - 0.5);
        ry.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
    >
      <div aria-hidden className="absolute left-[120px] top-[200px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(25,194,214,.45),rgba(30,107,255,.22)_45%,transparent_70%)] blur-2xl" />
      {STACK.map((t, i) => <Layer key={t.ticker} t={t} i={i} mx={mx} my={my} />)}
    </div>
  );
}
