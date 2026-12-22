"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/content/site";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mt-16 max-w-[880px] border-b border-line">
      {faqs.items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q}>
            <h3>
              <button className="q" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                {it.q}
                {isOpen ? <Minus className="flex-none text-blue" strokeWidth={1.5} aria-hidden /> : <Plus className="flex-none text-blue" strokeWidth={1.5} aria-hidden />}
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="-mt-3 max-w-[700px] pb-7 text-[17px] leading-relaxed text-[#4A5A6C]">
              {it.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
