import type { Page } from "./pages-a";
import { dstocksPages } from "./pages-dstocks";
import { marketsCryptoPages } from "./pages-markets";
import { stableInvestorPages } from "./pages-stable";
import { instDevPages } from "./pages-inst";
import { insightsSupportPages } from "./pages-insights";
export * from "./pages-a";

export const pages: Page[] = [...dstocksPages, ...marketsCryptoPages, ...stableInvestorPages, ...instDevPages, ...insightsSupportPages];
export const pageByPath: Record<string, Page> = Object.fromEntries(pages.map((p) => [p.path, p]));
