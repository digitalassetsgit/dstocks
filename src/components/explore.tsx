"use client";
import { useState } from "react";
import { DASHBOARD_LINK, explore, tiles } from "@/content/site";
import { ArrowUpRight } from "lucide-react";
import { Asset3D, Connector, Ticker } from "./bits";

export function ExploreGrid() {
  const [f, setF] = useState<(typeof explore.chips)[number]>("All");
  const shown = tiles.filter((t) => f === "All" || t.kind === f);
  return (
    <>
      <div className="mb-6 mt-14 flex gap-2.5" role="group" aria-label="Filter DStocks">
        {explore.chips.map((c) => (
          <button key={c} className="chip" aria-pressed={f === c} onClick={() => setF(c)}>{c}</button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {shown.map((t, i) => {
          // Index trackers still carry a placeholder fund name, so they lead with the product name.
          const pendingFund = t.base.trim().startsWith("[");
          return (
            <li key={t.name}>
              <a
                href={DASHBOARD_LINK}
                className={`tile t${(i % 4) + 1} h-full`}
                aria-label={pendingFund ? `${t.name}, ${t.status}` : `${t.name}, ${t.base}.d, ${t.status}`}
              >
                <div className="tile-top">
                  <span className="pill"><span className="st-dot" aria-hidden />{t.status}</span>
                </div>
                <Asset3D logo={t.logo} name={t.name} className="tile-a3d" />
                <div className="tile-body">
                  {pendingFund ? (
                    <span className="tile-display">{t.name}</span>
                  ) : (
                    <>
                      <Ticker base={t.base} className="tile-tk" />
                      <span className="tile-name">{t.name}</span>
                    </>
                  )}
                  <p className="tile-desc">{t.description}</p>
                </div>
                <div className="tile-foot">
                  <Connector label={explore.backedLabel} />
                  <span className="feat-go" aria-hidden><ArrowUpRight size={16} strokeWidth={1.75} /></span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}
