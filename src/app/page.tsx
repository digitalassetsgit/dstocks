import { ArrowUpRight, Check, Minus } from "lucide-react";
import { DASHBOARD_LINK, REGISTER_LINK, compare, cta, eligibility, explore, faqs, getStarted, hero, how, ribbon, terms, tiles } from "@/content/site";
import { Asset3D, Connector, Eyebrow, LogoMark, Ticker } from "@/components/bits";
import { ExploreGrid } from "@/components/explore";
import { Faq } from "@/components/faq";
import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import { DrawLine, Reveal } from "@/components/reveal";
import { ArtImage } from "@/components/art-image";
import { MobileHero } from "@/components/mobile-hero";
import { HeroTiles } from "@/components/hero-tiles";

export default function Home() {
  const featured = explore.featured.map((i) => tiles[i]);
  return (
    <>
      <Header />
      <main id="top">
        {/* 1. Hero */}
        <section id="hero" className="hero-sec hero-bg panel relative isolate overflow-hidden" aria-labelledby="hero-h">
          <div className="absolute right-[2%] top-[110px] hidden lg:block xl:right-[6%]"><HeroTiles /></div>
          <div className="w lg:relative lg:max-w-[1152px]">
            <div className="lg:hidden"><MobileHero /></div>
            <div className="hidden flex-col justify-center pt-[92px] lg:flex lg:h-[860px] lg:max-w-[640px]">
              <Reveal>
                <Eyebrow text={hero.eyebrow} light />
                <h1 id="hero-h" className="text-[44px] font-semibold leading-[.98] tracking-[-0.04em] min-[400px]:text-[48px] sm:text-[72px] xl:text-[96px]">
                  {hero.headlineA}<br />{hero.headlineB}{" "}
                  <span className="bg-gradient-to-r from-white to-[#3FB8FF] bg-clip-text text-transparent">{hero.headlineEm}</span>
                </h1>
                <p className="mb-10 mt-8 max-w-[540px] text-[16px] leading-relaxed text-[#E6EEF8] md:text-[19px]">{hero.sub}</p>
                <div className="flex flex-col gap-3.5 sm:flex-row">
                  <a href={hero.primary.href} className="btn bp">{hero.primary.label}</a>
                  <a href={hero.ghost.href} className="btn bo">{hero.ghost.label}</a>
                </div>
                <p className="mt-6 text-[13px] text-[#E6EEF8]">{hero.micro}</p>
              </Reveal>
            </div>
            <div className="mt-8 border-t border-white/15 pb-8 pt-6 lg:mt-0 lg:px-0 lg:pb-16 lg:pt-10">
              <div className="marquee -mx-5 overflow-hidden md:-mx-8 lg:hidden" aria-label="Example companies" role="region">
                <ul className="marquee-track flex w-max items-center gap-10 px-5 text-white opacity-80">
                  {[...ribbon, ...ribbon].map((r, i) => (
                    <li key={i} aria-hidden={i >= ribbon.length} className="flex items-center gap-2.5 text-[20px] font-semibold">
                      <span className="[&_img]:brightness-0 [&_img]:invert"><LogoMark logo={r.logo} name={r.name} size={24} /></span>
                      {r.name}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="hidden flex-wrap items-center justify-between gap-x-10 gap-y-6 px-10 opacity-70 lg:flex" aria-label="Example companies">
                {ribbon.map((r) => (
                  <li key={r.name} className="flex items-center gap-2.5 text-[22px] font-semibold md:text-[26px]">
                    <span className="[&_img]:brightness-0 [&_img]:invert"><LogoMark logo={r.logo} name={r.name} size={28} /></span>
                    {r.name}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-center text-[13px] leading-relaxed text-[#E6EEF8] lg:mt-6">{hero.ribbonCaption}</p>
            </div>
          </div>
        </section>

        {/* 2. Explore */}
        <section id="explore" className="sec explore-sec panel" aria-labelledby="ex-h">
          <div className="w">
            <Reveal>
              <Eyebrow num={explore.eyebrowNum} text={explore.eyebrow} />
              <h2 id="ex-h" className="h2">{explore.headline}</h2>
              <p className="lead">{explore.copy}</p>
            </Reveal>
            <ul className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3 xl:gap-6">
              {featured.map((t, i) => {
                // The index trackers still carry a placeholder fund name, so they lead with the product name instead of a fake ticker.
                const pendingFund = t.base.trim().startsWith("[");
                return (
                  <li key={t.name}>
                    <Reveal delay={i * 0.08} className="h-full">
                      <a
                        href={DASHBOARD_LINK}
                        className={`feat f${i + 1} h-full`}
                        aria-label={pendingFund ? `Featured: ${t.name}` : `Featured: ${t.name}, ${t.base}.d`}
                      >
                        <div className="feat-head">
                          <span className="feat-kind mono">{t.kind === "ETFs" ? "ETF" : "Stock"}</span>
                        </div>
                        <div className="feat-main">
                          {pendingFund ? (
                            <span className="feat-display">{t.name}</span>
                          ) : (
                            <>
                              <Ticker base={t.base} className="feat-ticker" />
                              <span className="feat-name">{t.name}</span>
                            </>
                          )}
                          <p className="feat-desc">{t.description}</p>
                        </div>
                        <Asset3D logo={t.logo} name={t.name} className="feat-a3d" featured />
                        <div className="feat-foot">
                          <Connector label={explore.backedLabel} />
                          <span className="feat-go" aria-hidden><ArrowUpRight size={16} strokeWidth={1.75} /></span>
                        </div>
                      </a>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
            <ExploreGrid />
            <div className="mt-8 flex flex-col items-start justify-between gap-6 text-[14px] explore-note md:flex-row md:items-center">
              <p className="max-w-[720px]">{explore.note}</p>
              <a href={DASHBOARD_LINK} className="btn bo l flex-none">{explore.button}</a>
            </div>
          </div>
        </section>

        {/* 3. How */}
        <section id="how" className="sec bg-cool" aria-labelledby="how-h">
          <div className="w">
            <Reveal>
              <Eyebrow num={how.eyebrowNum} text={how.eyebrow} />
              <h2 id="how-h" className="h2">{how.headline}</h2>
            </Reveal>
            <Reveal className="relative mt-16 overflow-hidden rounded-[28px] shadow-[0_40px_80px_rgba(1,38,121,.2)] md:rounded-[40px]">
              <ArtImage name="bridge" alt={how.bridgeAlt} className="h-[440px] w-full object-cover object-center md:h-[460px] md:object-[center_60%]" />
              <span className="mono absolute left-1/2 top-5 -translate-x-1/2 text-[11px] md:translate-x-0 md:top-auto md:bottom-5 md:left-6 tracking-[.15em] text-[#E6EEF8] md:bottom-10 md:left-[150px] md:text-[13px]">{how.bridgeLeft}</span>
              <span className="mono absolute bottom-5 left-1/2 -translate-x-1/2 text-[11px] md:translate-x-0 md:left-auto md:right-6 tracking-[.15em] text-[#E6EEF8] md:bottom-10 md:right-[150px] md:text-[13px]">{how.bridgeRight}</span>
            </Reveal>
            <ol className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-[72px] lg:grid-cols-4 lg:gap-0">
              <DrawLine className="absolute left-[12%] right-[12%] top-9 hidden h-0.5 bg-gradient-to-r from-[#9FB2C8] via-blue to-teal lg:block" />
              {how.steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-5 lg:flex-col lg:items-center lg:px-6 lg:text-center">
                  <span className="nd" style={i === 1 ? { borderColor: "#2878E8" } : i === 2 ? { background: "#087F8C", borderColor: "#087F8C", color: "#fff" } : i === 3 ? { borderColor: "#087F8C" } : undefined}>{s.node}</span>
                  <div className="lg:mt-8">
                    <h3 className="mb-2.5 text-[22px] font-semibold">{s.title}</h3>
                    <p className="text-[16px] leading-relaxed text-[#4A5A6C]">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-16 text-center text-[14px] text-[#4A5A6C] lg:mt-[72px]">{how.line}</p>
          </div>
        </section>

        {/* 4. Terms */}
        <section className="sec bg-white" aria-labelledby="terms-h">
          <div className="w">
            <Reveal>
              <Eyebrow num={terms.eyebrowNum} text={terms.eyebrow} />
              <h2 id="terms-h" className="h2">{terms.headline}</h2>
            </Reveal>
            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
              {[{ t: terms.getTitle, items: terms.get, yes: true }, { t: terms.dontTitle, items: terms.dont, yes: false }].map((c) => (
                <Reveal key={c.t} className="card">
                  <h3 className="mb-7 text-[28px] font-semibold tracking-tight">{c.t}</h3>
                  <ul>
                    {c.items.map((it) => (
                      <li key={it} className="li">
                        <span className={`ic ${c.yes ? "bg-teal/10 text-teal" : "bg-[#EEF1F5] text-slate"}`} aria-hidden>{c.yes ? <Check size={16} strokeWidth={2} /> : <Minus size={16} strokeWidth={2} />}</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Compare */}
        <section className="sec bg-cool" aria-labelledby="cmp-h">
          <div className="w">
            <Reveal>
              <Eyebrow num={compare.eyebrowNum} text={compare.eyebrow} />
              <h2 id="cmp-h" className="h2">{compare.headline}</h2>
            </Reveal>
            <Reveal className="mt-16 hidden overflow-hidden rounded-[28px] border border-line bg-white md:block">
              <table className="w-full border-collapse text-[16px] md:text-[17px]">
                <thead>
                  <tr className="mono text-left text-[13px] tracking-[.12em] text-slate">
                    {compare.head.map((h, i) => (
                      <th key={h} scope="col" className={`px-7 py-6 font-medium ${i === 1 ? "border-t-2 border-teal bg-[#EAF2FF] text-navy" : ""}`}>{h.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compare.rows.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row" className="w-[22%] border-t border-[#E6EBF1] px-7 py-6 text-left font-semibold">{r[0]}</th>
                      <td className="border-t border-[#E6EBF1] bg-[#EAF2FF] px-7 py-6 text-navy">{r[1]}</td>
                      <td className="border-t border-[#E6EBF1] px-7 py-6 text-[#4A5A6C]">{r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <ul className="mt-10 flex flex-col gap-4 md:hidden">
              {compare.rows.map((r) => (
                <li key={r[0]} className="rounded-[24px] border border-line bg-white p-5">
                  <h3 className="text-[18px] font-semibold">{r[0]}</h3>
                  <dl className="mt-3 flex flex-col gap-3 text-[15px] leading-snug">
                    <div className="rounded-[14px] border-l-2 border-teal bg-[#EAF2FF] p-3">
                      <dt className="mono mb-1 text-[11px] tracking-[.12em] text-slate">{compare.head[1].toUpperCase()}</dt>
                      <dd className="text-navy">{r[1]}</dd>
                    </div>
                    <div className="p-3 pt-0">
                      <dt className="mono mb-1 text-[11px] tracking-[.12em] text-slate">{compare.head[2].toUpperCase()}</dt>
                      <dd className="text-[#4A5A6C]">{r[2]}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-[14px] text-[#4A5A6C]">{compare.caption}</p>
          </div>
        </section>

        {/* 6. Get started */}
        <section id="get-started" className="bg-cool pb-[72px] md:pb-[120px] lg:pb-[180px]" aria-labelledby="gs-h">
          <div className="mx-auto max-w-[1392px] px-3 md:px-6">
            <div className="mx-auto max-w-[1200px] px-2 md:px-2 xl:px-0"><Eyebrow num={getStarted.eyebrowNum} text={getStarted.eyebrow} /></div>
            <h2 id="gs-h" className="sr-only">{getStarted.eyebrow}</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Reveal className="gcard lg:pr-[300px]">
                <p className="lab">{getStarted.investors.label}</p>
                <h3 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{getStarted.investors.headline}</h3>
                <ol className="sl mb-8 mt-2">
                  {getStarted.investors.steps.map((s, i) => <li key={s}><div><b>{String(i + 1).padStart(2, "0")}</b>{s}</div></li>)}
                </ol>
                <a href={REGISTER_LINK} className="btn bp mt-auto self-start">{getStarted.investors.button}</a>
                <div aria-hidden className="mt-10 h-[440px] w-[230px] self-center sm:h-[500px] sm:w-[250px] rounded-[40px] border border-[#1B3F7A] bg-navy p-2.5 shadow-[0_30px_60px_rgba(0,13,58,.3)] lg:absolute lg:right-10 lg:top-[110px] lg:mt-0">
                  <div className="h-full rounded-[32px] bg-cool px-4 pb-4 pt-9 text-navy">
                    <div className="mb-4 text-[20px] font-semibold">{getStarted.investors.phoneTitle}</div>
                    {getStarted.investors.phoneRows.map((r) => (
                      <div key={r.base} className="mb-2.5 flex items-center gap-3 rounded-[14px] border border-[#E4E9EF] bg-white p-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-cool"><LogoMark logo={r.logo} name={r.name} size={20} /></span>
                        <div><Ticker base={r.base} className="text-[15px]" /><div className="text-[12px] text-slate">{r.name}</div></div>
                        <span className="mono ml-auto rounded-full border border-teal px-2 py-0.5 text-[11px] text-teal">1:1</span>
                      </div>
                    ))}
                    <div className="mono mt-4 text-center text-[11px] tracking-wider text-teal">{getStarted.investors.phoneFoot}</div>
                  </div>
                </div>
              </Reveal>
              <Reveal className="gcard !pt-0" delay={0.08}>
                <div id="issuers" className="-mx-8 mb-7 md:-mx-[52px]">
                  <ArtImage name="issuer_logos" alt={getStarted.issuers.imageAlt} className="block h-[340px] w-full object-cover object-[center_45%] md:h-[260px] md:object-[center_55%]" />
                </div>
                <p className="lab">{getStarted.issuers.label}</p>
                <h3 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">{getStarted.issuers.headline}</h3>
                <ol className="sl mb-8 mt-2">
                  {getStarted.issuers.steps.map((s, i) => <li key={s}><div><b>{String(i + 1).padStart(2, "0")}</b>{s}</div></li>)}
                </ol>
                <p className="mb-7 flex-1 text-[14px] text-[#E6EEF8]">{getStarted.issuers.note}</p>
                <a href={DASHBOARD_LINK} className="btn bo self-start">{getStarted.issuers.button}</a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 7. Eligibility + FAQs */}
        <div className="bg-white py-7 md:py-9">
          <div className="w flex items-center gap-5 text-[16px] md:text-[19px]">
            <span className="mono inline-flex flex-none items-center gap-1 rounded-xl border border-line bg-cool px-3.5 py-2 text-[22px] font-semibold" aria-hidden><span className="dot" />d</span>
            <p>{eligibility}</p>
          </div>
        </div>
        <section id="faqs" className="sec bg-white !pt-16 md:!pt-24" aria-labelledby="faq-h">
          <div className="w">
            <Reveal>
              <Eyebrow num={faqs.eyebrowNum} text={faqs.eyebrow} />
              <h2 id="faq-h" className="h2">{faqs.headline}</h2>
            </Reveal>
            <Faq />
          </div>
        </section>

        {/* Final CTA */}
        <section className="mesh panel relative isolate text-white" aria-labelledby="cta-h">
          <div className="w pb-20 pt-20 md:pb-[120px] md:pt-[200px]">
            <DrawLine className="mb-10 h-0.5 bg-gradient-to-r from-transparent via-blue to-teal md:mb-24" />
            <Reveal>
              <h2 id="cta-h" className="max-w-[900px] text-[44px] font-bold leading-[1.02] tracking-[-0.04em] md:text-[80px]">{cta.headline}</h2>
              <p className="mt-5 text-[16px] text-[#E6EEF8] md:text-[18px]">{cta.copy}</p>
              <div className="mt-10 flex flex-col gap-3.5 sm:flex-row">
                <a href={REGISTER_LINK} className="btn bp">{cta.primary}</a>
                <a href={DASHBOARD_LINK} className="btn bo">{cta.ghost}</a>
              </div>
              <p className="mt-6 text-[13px] text-[#E6EEF8]">{cta.line}</p>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
