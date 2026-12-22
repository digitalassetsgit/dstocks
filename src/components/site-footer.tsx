import { LOGIN_LINK, REGISTER_LINK, DASHBOARD_LINK, footer } from "@/content/site";
import { navGroups } from "@/content/nav";
import { Wordmark } from "./header";

export function SiteFooter() {
  return (
    <footer className="safe-bottom bg-cool pt-16 md:pt-24">
      <div className="w">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_3fr]">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-[320px] text-[15px] leading-relaxed text-slate">{footer.line}</p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
              <li><a className="text-[#4A5A6C] hover:text-blue" href={LOGIN_LINK}>Login</a></li>
              <li><a className="text-[#4A5A6C] hover:text-blue" href={REGISTER_LINK}>Get Started</a></li>
              <li><a className="text-[#4A5A6C] hover:text-blue" href={DASHBOARD_LINK}>Dashboard</a></li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {navGroups.map((g) => (
              <nav key={g.label} aria-label={g.label}>
                <h2 className="mono mb-4 text-[12px] font-medium tracking-[.15em] text-slate">{g.label.toUpperCase()}</h2>
                <ul>{g.items.map((l) => <li key={l.href + l.label}><a href={l.href} className="flex min-h-10 items-center text-[14px] text-[#4A5A6C] hover:text-blue md:min-h-0 md:py-1">{l.label}</a></li>)}</ul>
              </nav>
            ))}
            <nav aria-label="Ecosystem">
              <h2 className="mono mb-4 text-[12px] font-medium tracking-[.15em] text-slate">ECOSYSTEM</h2>
              <ul>{["RWA.win", "RWA Chain", "RWAUSD.Ai", "DiPay.Ai", "Gold.RWA.win"].map((l) => <li key={l} className="flex min-h-10 items-center text-[14px] text-[#4A5A6C] md:min-h-0 md:py-1">{l}</li>)}</ul>
            </nav>
          </div>
        </div>
        <p className="mt-16 border-t border-line pt-8 text-[13px] leading-relaxed text-slate">
          {footer.disclaimer} <span className="mono">{footer.disclaimerFlag}</span>
        </p>
        <div className="flex flex-col gap-2 py-8 text-[13px] text-slate sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Stocks.RWA.win · DStocks</span>
          <span className="font-semibold text-navy">Powered by DAC LLC</span>
        </div>
      </div>
    </footer>
  );
}
