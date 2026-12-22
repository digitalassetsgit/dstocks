import type { Status } from "@/content/nav";

const tone: Record<Status, string> = {
  Available: "st-av",
  "Application only": "st-app",
  Planned: "st-plan",
  "To be confirmed": "st-tbc",
  Information: "st-info",
};

export function StatusBadge({ status, light = false }: { status: Status; light?: boolean }) {
  return <span className={`st ${tone[status]} ${light ? "st-light" : ""}`}>{status}</span>;
}
