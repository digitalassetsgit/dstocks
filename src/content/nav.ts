// Site navigation for Stocks.RWA.win. Nine groups per the Navigation and Content Upgrade Guide.
// Status values: guide-derived where the guide states it, otherwise "To be confirmed".
export type Status = "Available" | "Application only" | "Planned" | "To be confirmed" | "Information";

export type NavItem = { label: string; href: string; desc: string; status: Status };
export type NavGroup = { label: string; short?: string; href: string; blurb: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    label: "DStocks", href: "/dstocks", blurb: "The DStocks product family on Stocks.RWA.win.",
    items: [
      { label: "Overview", href: "/dstocks", desc: "Three services under one product brand", status: "Information" },
      { label: "Digital Stocks", href: "/dstocks/digital-stocks", desc: "Digital access to stocks and ETFs", status: "To be confirmed" },
      { label: "Tokenized Stocks", href: "/dstocks/tokenized-stocks", desc: "Token exposure backed per product terms", status: "To be confirmed" },
      { label: "Stocks as a Service", href: "/dstocks/stocks-as-a-service", desc: "Embed stock access in your platform", status: "Application only" },
      { label: "ETFs", href: "/dstocks/etfs", desc: "Fund basics, categories and risks", status: "To be confirmed" },
      { label: "Product Comparison", href: "/dstocks/comparison", desc: "Structure, rights and custody side by side", status: "Information" },
    ],
  },
  {
    label: "Markets", href: "/markets", blurb: "Market information with clear source and timing labels.",
    items: [
      { label: "Market Overview", href: "/markets", desc: "Sessions, indices and data labels", status: "Information" },
      { label: "Stocks", href: "/markets/stocks", desc: "Company pages and availability", status: "To be confirmed" },
      { label: "ETFs", href: "/markets/etfs", desc: "Fund listings and details", status: "To be confirmed" },
      { label: "Market Movers", href: "/markets/movers", desc: "Gainers, decliners and most active", status: "To be confirmed" },
      { label: "Sectors & Themes", href: "/markets/sectors", desc: "Browse by industry and theme", status: "To be confirmed" },
      { label: "Market Calendar", href: "/markets/calendar", desc: "Earnings, dividends and holidays", status: "To be confirmed" },
      { label: "Watchlists", href: "/markets/watchlists", desc: "Track names after you log in", status: "To be confirmed" },
    ],
  },
  {
    label: "Crypto", href: "/crypto", blurb: "Digital assets alongside your DStocks.",
    items: [
      { label: "Crypto Overview", href: "/crypto", desc: "What crypto access covers here", status: "Information" },
      { label: "Explore Assets", href: "/crypto/assets", desc: "Purpose, networks and functions", status: "To be confirmed" },
      { label: "Trading", href: "/crypto/trading", desc: "Order types, limits and fees", status: "To be confirmed" },
      { label: "Custody & Wallets", href: "/crypto/custody", desc: "Who holds what, and how", status: "To be confirmed" },
      { label: "Crypto as a Service", href: "/crypto/crypto-as-a-service", desc: "Crypto features for partner platforms", status: "To be confirmed" },
    ],
  },
  {
    label: "Stablecoin", href: "/stablecoin", blurb: "Funding, payment and settlement flows.",
    items: [
      { label: "Overview", href: "/stablecoin", desc: "How stablecoin services fit together", status: "Information" },
      { label: "Stablecoin Finance", href: "/stablecoin/finance", desc: "Treasury and balance management", status: "To be confirmed" },
      { label: "Stablecoin Payments", href: "/stablecoin/payments", desc: "Pay and get paid, via DiPay.Ai", status: "To be confirmed" },
      { label: "Stablecoin Settlement", href: "/stablecoin/settlement", desc: "Settle and reconcile transactions", status: "To be confirmed" },
      { label: "Funding & Conversion", href: "/stablecoin/funding-conversion", desc: "Move between fiat and stablecoins", status: "To be confirmed" },
    ],
  },
  {
    label: "Investors", href: "/investors", blurb: "Everything an eligible investor needs before starting.",
    items: [
      { label: "Investing Overview", href: "/investors", desc: "Products, users and what to know first", status: "Information" },
      { label: "How It Works", href: "/investors/how-it-works", desc: "Register, verify, fund, invest", status: "Information" },
      { label: "Accounts & Eligibility", href: "/investors/accounts-eligibility", desc: "Account types and documents", status: "To be confirmed" },
      { label: "Funding & Withdrawals", href: "/investors/funding-withdrawals", desc: "Methods, timing and limits", status: "To be confirmed" },
      { label: "Portfolio Tools", href: "/investors/portfolio-tools", desc: "Holdings, cash and activity", status: "To be confirmed" },
      { label: "Fees", href: "/investors/fees", desc: "Every charge, in one place", status: "To be confirmed" },
    ],
  },
  {
    label: "Institutions & Issuers", short: "Institutions", href: "/institutions", blurb: "For businesses, issuers and partners.",
    items: [
      { label: "Institutional Overview", href: "/institutions", desc: "Client types and engagement models", status: "Information" },
      { label: "Issuer Solutions", href: "/institutions/issuer-solutions", desc: "Preparation to ongoing asset services", status: "Application only" },
      { label: "Tokenize Your Securities", href: "/institutions/tokenize", desc: "Feasibility to lifecycle servicing", status: "Application only" },
      { label: "Embedded Investing", href: "/institutions/embedded-investing", desc: "Branded investing for your users", status: "Application only" },
      { label: "Treasury & Settlement", href: "/institutions/treasury-settlement", desc: "Business funding and reconciliation", status: "To be confirmed" },
      { label: "Partner With Us", href: "/institutions/partner", desc: "Send a structured business enquiry", status: "Application only" },
    ],
  },
  {
    label: "Developers", href: "/developers", blurb: "Integration layer for approved partners.",
    items: [
      { label: "Developer Overview", href: "/developers", desc: "Architecture and access model", status: "Information" },
      { label: "APIs & Integration", href: "/developers/apis", desc: "Account, trading and data interfaces", status: "Application only" },
      { label: "Market Data", href: "/developers/market-data", desc: "Data scope and redistribution terms", status: "To be confirmed" },
      { label: "Sandbox", href: "/developers/sandbox", desc: "Test before an approved launch", status: "Application only" },
      { label: "Documentation", href: "/developers/documentation", desc: "Shared with approved developers", status: "Application only" },
      { label: "Service Status", href: "/developers/status", desc: "Component availability", status: "To be confirmed" },
    ],
  },
  {
    label: "Insights", href: "/insights", blurb: "Research and education, not advice.",
    items: [
      { label: "Market Insights", href: "/insights", desc: "Market and sector developments", status: "Information" },
      { label: "Company Research", href: "/insights/company-research", desc: "Businesses, reports and context", status: "Information" },
      { label: "Learning Center", href: "/insights/learning-center", desc: "Stocks, ETFs, orders and sessions", status: "Information" },
      { label: "Tokenization Academy", href: "/insights/tokenization-academy", desc: "Backing, custody, rights, redemption", status: "Information" },
      { label: "News & Updates", href: "/insights/news", desc: "Product releases and notices", status: "Information" },
      { label: "Glossary", href: "/insights/glossary", desc: "Investment and digital-asset terms", status: "Information" },
    ],
  },
  {
    label: "About & Support", short: "Support", href: "/about", blurb: "Who we are and how to get help.",
    items: [
      { label: "About DStocks", href: "/about", desc: "The platform and operating roles", status: "Information" },
      { label: "Contact Us", href: "/support/contact", desc: "Send an enquiry", status: "Information" },
      { label: "Help Center", href: "/support/help-center", desc: "Account, funding and transfer help", status: "Information" },
      { label: "FAQs", href: "/support/faqs", desc: "Searchable questions by category", status: "Information" },
      { label: "Trust & Security", href: "/about/trust-security", desc: "Safeguards, data and provider roles", status: "Information" },
      { label: "Legal & Disclosures", href: "/legal", desc: "Terms, privacy, fees and disclosures", status: "Information" },
    ],
  },
];

export function findItem(href: string) {
  for (const g of navGroups) for (const i of g.items) if (i.href === href) return { group: g, item: i };
  return null;
}
