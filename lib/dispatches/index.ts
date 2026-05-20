import type { Dispatch } from "@/lib/types";
import issue045 from "./2026-06-02";
import issue044 from "./2026-05-26";
import issue042 from "./2026-05-19";
import issue041 from "./2026-05-12";
import issue040 from "./2026-05-05";

const all: Dispatch[] = [issue045, issue044, issue042, issue041, issue040].sort(
  (a, b) => b.date.localeCompare(a.date),
);

export function getAllDispatches(): Dispatch[] {
  return all;
}

export function getLatestDispatch(): Dispatch {
  return all[0];
}

export function getDispatchBySlug(slug: string): Dispatch | undefined {
  return all.find((d) => d.slug === slug);
}
