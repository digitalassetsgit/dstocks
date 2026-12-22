"use client";
import { motion, useReducedMotion } from "framer-motion";

// Fade and rise 16px on entry; under prefers-reduced-motion the change is instant (no movement).
export function Reveal({ children, className, delay = 0, style }: { children: React.ReactNode; className?: string; delay?: number; style?: React.CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={reduce ? { duration: 0 } : { duration: 0.6, ease: "easeOut", delay }}>
      {children}
    </motion.div>
  );
}

export function DrawLine({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const reduce = useReducedMotion();
  return (
    <motion.div aria-hidden className={className} style={{ transformOrigin: "left", ...style }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={reduce ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }} />
  );
}
