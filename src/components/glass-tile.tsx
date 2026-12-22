import { tileFiles, tileWidths } from "@/content/assets.generated";
import { Ticker } from "./bits";

export type TileLogo = "apple" | "tesla" | "nvidia" | "microsoft" | "amazon";
export type Tint = "blue" | "sky";

type Props = {
  logo: TileLogo;
  ticker: string; // underlying ticker; rendered with a champagne ".d"
  name: string;
  tint?: Tint;
  angle?: boolean; // use the angled 3D render when one exists
  size?: number; // rendered px
  showName?: boolean;
  dark?: boolean; // name label on a dark background
  className?: string;
  style?: React.CSSProperties;
};

/** imagePAL's glass tile (public/tiles/*.webp) when present, else a CSS glass tile with the white SVG logo.
 *  The ticker sits on the tile's lower face; the company name sits under it. */
export function GlassTile({ logo, ticker, name, tint = "blue", angle = false, size = 120, showName = true, dark = false, className = "", style }: Props) {
  const angled = `${logo}_angle_${tint}`;
  const flat = `${logo}_${tint}`;
  const file = angle && tileFiles.includes(angled) ? angled : tileFiles.includes(flat) ? flat : null;
  return (
    <figure className={`relative m-0 flex flex-col items-center ${className}`} style={{ width: size, ...style }} aria-label={`${ticker}.d, ${name}`}>
      <div className="relative" style={{ width: size, height: size }}>
        {file ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/tiles/${file}-${tileWidths[1]}.webp`}
            srcSet={tileWidths.map((w) => `/tiles/${file}-${w}.webp ${w}w`).join(", ")}
            sizes={`${size}px`}
            alt=""
            width={size}
            height={size}
            draggable={false}
            className="tile-png h-full w-full select-none object-contain"
          />
        ) : (
          <div className={`css-tile ${tint === "sky" ? "css-tile-sky" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/${logo}.svg`} alt="" className="css-tile-logo" />
          </div>
        )}
        <span aria-hidden className="absolute inset-x-0 bottom-[12%] text-center leading-none">
          <Ticker base={ticker} className="tile-label" style={{ fontSize: Math.max(11, Math.round(size * 0.11)) }} />
        </span>
      </div>
      {showName && <figcaption aria-hidden className={`mt-1.5 text-center text-[12px] font-medium ${dark ? "text-[#E6EEF8]" : "text-slate"}`}>{name}</figcaption>}
    </figure>
  );
}
