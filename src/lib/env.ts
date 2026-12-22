/**
 * Every external API and service connection used by this site.
 * Values live in .env.local (real values, gitignored). Keys and placeholders are listed in .env.example.
 * NEXT_PUBLIC_* values are read literally so Next.js can inline them in the static export.
 */
function required(name: string, value: string | undefined): string {
  const v = value?.trim();
  if (!v) throw new Error(`Missing environment variable ${name}. Copy .env.example to .env.local and set it.`);
  return v;
}

/** Platform login, register and dashboard links. */
export const LOGIN_URL = required("NEXT_PUBLIC_LOGIN_URL", process.env.NEXT_PUBLIC_LOGIN_URL);
export const REGISTER_URL = required("NEXT_PUBLIC_REGISTER_URL", process.env.NEXT_PUBLIC_REGISTER_URL);
export const DASHBOARD_URL = required("NEXT_PUBLIC_DASHBOARD_URL", process.env.NEXT_PUBLIC_DASHBOARD_URL);
