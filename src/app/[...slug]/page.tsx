import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageByPath, pages } from "@/content/pages";
import { ServicePage } from "@/components/service-page";
import { CompanyPage } from "@/components/company-page";
import { companies, companySlug } from "@/components/extras";

type Props = { params: Promise<{ slug: string[] }> };
const companyFor = (slug: string[]) => slug.length === 3 && slug[0] === "markets" && slug[1] === "stocks" ? companies.find((c) => companySlug(c.base) === slug[2]) : undefined;

export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...pages.map((p) => ({ slug: p.path.slice(1).split("/") })),
    ...companies.map((c) => ({ slug: ["markets", "stocks", companySlug(c.base)] })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = companyFor(slug);
  if (c) return { title: `${c.base}.d · ${c.name} | DStocks`, description: `Example company page for ${c.name} on Stocks.RWA.win.` };
  const p = pageByPath["/" + slug.join("/")];
  return p ? { title: `${p.title.split(":")[0]} | DStocks`, description: p.sub } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const c = companyFor(slug);
  if (c) return <CompanyPage c={c} />;
  const p = pageByPath["/" + slug.join("/")];
  if (!p) notFound();
  return <ServicePage p={p} />;
}
