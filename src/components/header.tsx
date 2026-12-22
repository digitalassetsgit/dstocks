"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { LOGIN_LINK, REGISTER_LINK, nav } from "@/content/site";
import { navGroups } from "@/content/nav";
import { StatusBadge } from "./status";

export function Wordmark({ className = "" }: { className?: string }) {
  const [a, b, c] = nav.wordmark;
  return (
    <span className={`wmk inline-flex items-center gap-2.5 ${className}`}>
      <span className="brand-mark" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bm-color" src="/brand/dstocks-logo.webp" alt="" width={32} height={32} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bm-white" src="/brand/dstocks-logo-white.webp" alt="" width={32} height={32} />
      </span>
      <span className="wmk-text">{a}<span className="text-champagne">.</span>{b}<span className="text-champagne">.</span>{c}</span>
    </span>
  );
}

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

export function Header() {
  const pathname = norm(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<number | null>(null);
  const [acc, setAcc] = useState<number[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const [onBlue, setOnBlue] = useState(true);
  const navRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearT = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  const hoverOpen = (i: number) => { clearT(); timer.current = setTimeout(() => setMega(i), mega === null ? 80 : 0); };
  const hoverClose = () => { clearT(); timer.current = setTimeout(() => setMega(null), 150); };
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 40);
      const h = document.getElementById("hero");
      setOnBlue(!!h && h.getBoundingClientRect().bottom > 72);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  // Restore accordion state for this tab session.
  useEffect(() => {
    try { const s = sessionStorage.getItem("ds-acc"); if (s) setAcc(JSON.parse(s)); } catch {}
  }, []);
  useEffect(() => { try { sessionStorage.setItem("ds-acc", JSON.stringify(acc)); } catch {} }, [acc]);
  // Escape closes menus; click outside closes the mega menu.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mega !== null) { const i = mega; setMega(null); document.getElementById(`mm-btn-${i}`)?.focus(); }
      if (open) { setOpen(false); burgerRef.current?.focus(); }
    };
    const click = (e: PointerEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setMega(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", click);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", click); };
  }, [mega, open]);

  const groupActive = (i: number) => navGroups[i].items.some((it) => it.href === pathname) || pathname.startsWith(navGroups[i].href + "/");
  const solid = open || mega !== null;
  const g = mega !== null ? navGroups[mega] : null;

  return (
    <>
      <header ref={navRef} onPointerLeave={(e) => { if (e.pointerType === "mouse") hoverClose(); }} className={`nav-glass safe-top fixed inset-x-0 top-0 z-50 ${solid ? "is-scrolled" : onBlue ? "on-blue" : scrolled ? "is-scrolled" : ""}`}>
        <nav aria-label="Main" className="wn flex h-[72px] items-center justify-between gap-4">
          <a href="/" className="flex min-h-11 flex-none items-center" aria-label="Stocks.RWA.win home"><Wordmark /></a>
          <ul className="hidden items-center gap-0 text-[13px] min-[1024px]:flex xl:text-[14px]">
            {navGroups.map((grp, i) => (
              <li key={grp.label} onPointerEnter={(e) => { if (e.pointerType === "mouse") hoverOpen(i); }}>
                <button id={`mm-btn-${i}`} type="button" className={`mm-trigger nav-link ${groupActive(i) ? "is-active" : ""}`} aria-expanded={mega === i} aria-controls="mega-panel" onClick={() => { clearT(); setMega(mega === i ? null : i); }}>
                  {grp.short ? <><span className="min-[1600px]:hidden">{grp.short}</span><span className="hidden min-[1600px]:inline">{grp.label}</span></> : grp.label}<ChevronDown size={12} strokeWidth={2} className={`transition-transform ${mega === i ? "rotate-180" : ""}`} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
          <div className="hidden flex-none items-center gap-3 text-[13px] min-[1024px]:flex xl:gap-5 xl:text-[14px]">
            <a href={LOGIN_LINK} className="nav-link font-medium">{nav.login}</a>
            <a href={REGISTER_LINK} className="btn btn-electric !min-h-[36px] !px-[14px] !text-[13px] xl:!min-h-[40px] xl:!px-[20px] xl:!text-[14px]">{nav.cta}</a>
          </div>
          <button ref={burgerRef} className="flex h-11 w-11 items-center justify-center rounded-xl transition-colors hover:bg-[#1E6BFF]/10 min-[1024px]:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X strokeWidth={1.75} /> : <Menu strokeWidth={1.75} />}
          </button>
        </nav>
        <AnimatePresence>
        {g && (
          <motion.div key="mega" id="mega-panel" role="region" aria-label={`${g.label} menu`} className="mega hidden min-[1024px]:block" onMouseEnter={clearT}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, x: "-50%" }} transition={{ duration: reduce ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}>
            <div className="mega-grid">
              <a href={g.href} className="mega-feat" onClick={() => setMega(null)}>
                <span className="text-[11px] font-semibold tracking-[.14em] text-[#9BE7EE]">{g.label.toUpperCase()}</span>
                <span className="mt-3 text-[20px] font-semibold leading-snug">{g.blurb}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[14px] font-semibold">View overview <ArrowRight size={16} aria-hidden /></span>
              </a>
              <ul className="mega-list">
                {g.items.map((it) => (
                  <li key={it.href + it.label} className="min-w-0">
                    <a href={it.href} aria-current={it.href === pathname ? "page" : undefined} className="mega-item" onClick={() => setMega(null)}>
                      <span className="block font-semibold text-navy">{it.label}</span><span className="mt-1.5 block"><StatusBadge status={it.status} /></span>
                      <span className="mt-1 block text-[13.5px] leading-snug text-slate">{it.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </header>
      {open && (
        <div id="mobile-menu" className="nav-drawer fixed inset-x-0 bottom-0 z-40 top-[calc(73px+env(safe-area-inset-top))] flex flex-col overflow-y-auto px-4 pt-3 min-[1024px]:hidden">
          <ul className="flex flex-col">
            {navGroups.map((grp, i) => {
              const ex = acc.includes(i);
              return (
                <li key={grp.label} className="border-b border-line/70">
                  <button type="button" className={`acc-btn ${groupActive(i) ? "text-[#1E6BFF]" : ""}`} aria-expanded={ex} aria-controls={`acc-${i}`} onClick={() => setAcc(ex ? acc.filter((x) => x !== i) : [...acc, i])}>
                    {grp.label}<ChevronDown size={20} className={`transition-transform ${ex ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  <ul id={`acc-${i}`} hidden={!ex} className="pb-3">
                    {grp.items.map((it) => (
                      <li key={it.href + it.label}>
                        <a href={it.href} aria-current={it.href === pathname ? "page" : undefined} onClick={() => setOpen(false)} className="acc-link">
                          <span>{it.label}</span><StatusBadge status={it.status} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <div className="sticky bottom-0 mt-auto grid grid-cols-2 gap-3 border-t border-line bg-white px-1 pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
            <a href={LOGIN_LINK} className="btn bo l !min-h-[48px]">{nav.login}</a>
            <a href={REGISTER_LINK} className="btn btn-electric !min-h-[48px]">{nav.cta}</a>
          </div>
        </div>
      )}
    </>
  );
}
