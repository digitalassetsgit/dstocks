import type { Logo } from "@/content/site";
import { tileFiles, tileWidths } from "@/content/assets.generated";

export function Ticker({ base, className = "", style }: { base: string; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={`tk mono font-semibold ${className}`} style={style}>
      {base}
      <em>.d</em>
    </span>
  );
}

export function Eyebrow({ num, text, light = false }: { num?: string; text: string; light?: boolean }) {
  return (
    <p className="eb" style={light ? { color: "#E6EEF8" } : undefined}>
      {num}
      <span className="dot" aria-hidden />
      {text}
    </p>
  );
}

export function LogoMark({ logo, name, size = 38 }: { logo: Logo; name: string; size?: number }) {
  if (logo.index)
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#087F8C" strokeWidth="1.5" role="img" aria-label={`${name} index glyph`}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" fill="#087F8C" />
      </svg>
    );
  if (logo.glyph)
    return (
      <span role="img" aria-label={`${name} logo`} style={{ fontWeight: 700, fontSize: size, lineHeight: 1, color: logo.glyphColor ?? "currentColor" }}>
        {logo.glyph}
      </span>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={logo.src} alt={`${name} logo`} width={size} height={size} style={{ width: size, height: size }} />;
}

/** The 3D brand render from public/tiles when one exists, else a CSS glass tile carrying the white logo. */
export function DStockArt({ logo, name, className = "" }: { logo: Logo; name: string; className?: string }) {
  const key = logo.src?.split("/").pop()?.replace(/\.svg$/, "");
  const angled = key ? `${key}_angle_blue` : "";
  const flat = key ? `${key}_blue` : "";
  const file = tileFiles.includes(angled) ? angled : tileFiles.includes(flat) ? flat : null;
  return (
    <span className={`dst-art ${className}`} aria-hidden>
      {file ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/tiles/${file}-${tileWidths[1]}.webp`}
          srcSet={tileWidths.map((w) => `/tiles/${file}-${w}.webp ${w}w`).join(", ")}
          sizes="(max-width: 767px) 130px, 150px"
          alt=""
          width={453}
          height={480}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      ) : (
        <span className="dst-art-glass">
          <span className="dst-art-glyph"><LogoMark logo={logo} name={name} size={48} /></span>
        </span>
      )}
    </span>
  );
}

export function Connector({ label }: { label: string }) {
  return (
    <div className="conn" aria-hidden>
      <span className="o" />
      <span className="ln">
        <small>{label}</small>
      </span>
      <span className="f" />
    </div>
  );
}

const asset3d: Record<string, string> = {
  Apple: "aapl", Microsoft: "msft", NVIDIA: "nvda", Tesla: "tsla", Alphabet: "googl", Amazon: "amzn",
  "S&P 500 tracker": "spx", "Nasdaq-100 tracker": "ndx",
};

const featuredArt = new Set(["aapl", "nvda", "spx"]);

// Hero-style 3D card art (blue glass tile on neon podium).
export function Asset3D({ name, logo, className = "", featured = false }: { name: string; logo: Logo; className?: string; featured?: boolean }) {
  const base = asset3d[name];
  if (!base) return <DStockArt logo={logo} name={name} className={className} />;
  return (
    <span className={`a3d ${className}`} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={featured && featuredArt.has(base) ? `/images/dstocks-featured/${base}.webp` : `/images/dstocks-gen/${base}.webp`} alt="" loading="lazy" decoding="async" draggable={false} />
    </span>
  );
}
