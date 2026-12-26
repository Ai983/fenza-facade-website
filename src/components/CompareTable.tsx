import { Link } from "react-router-dom";
import { imgUrl, type SystemFamily } from "@/lib/systems";

// The side-by-side comparison shared by /compare-systems (pick any two) and the fixed
// /compare/<a>-vs-<b> pages. Everything shown comes from the system data in lib/systems.ts.

export interface CompareRow {
  label: string;
  a: string;
  b: string;
}

/** Rows to compare: the basics, then every spec label either system has (blank where only one does). */
export const buildRows = (a: SystemFamily, b: SystemFamily): CompareRow[] => {
  const spec = (s: SystemFamily, label: string) => s.specs.find((x) => x.label === label)?.value ?? "Not listed";
  const labels: string[] = [];
  for (const s of [a, b]) for (const x of s.specs) if (!labels.includes(x.label)) labels.push(x.label);
  return [
    { label: "Category", a: a.category, b: b.category },
    { label: "In short", a: a.summary, b: b.summary },
    { label: "Typical data", a: a.typical, b: b.typical },
    { label: "Variants", a: a.variants.join(", "), b: b.variants.join(", ") },
    ...labels.map((l) => ({ label: l, a: spec(a, l), b: spec(b, l) })),
  ];
};

export const SystemHead = ({ s }: { s: SystemFamily }) => (
  <div>
    <div className="aspect-[4/3] overflow-hidden rounded-lg border border-cream/10 bg-ink-soft">
      <img src={imgUrl(s.hero)} alt={`${s.name} system`} loading="lazy" className="h-full w-full object-cover" />
    </div>
    <Link
      to={`/systems/${s.slug}`}
      className="mt-4 inline-block font-display text-2xl text-cream transition-colors hover:text-gold md:text-3xl"
    >
      {s.name} →
    </Link>
  </div>
);

const cell = (v: string) =>
  v === "Not listed" ? "text-sm text-cream/35" : "text-pretty text-[0.95rem] leading-relaxed text-cream/85";

/** The rows; `as` sets the heading level of each row label (h2 on its own page, h3 inside a section). */
export const CompareRows = ({ rows, as: H = "h2" }: { rows: CompareRow[]; as?: "h2" | "h3" }) => (
  <div className="border-t border-cream/10">
    {rows.map((r) => (
      <div key={r.label} className="border-b border-cream/10 py-6">
        <H className="text-[0.7rem] font-semibold uppercase tracking-wide2 text-sand">{r.label}</H>
        <div className="mt-3 grid grid-cols-2 gap-5 md:gap-8">
          <p className={cell(r.a)}>{r.a}</p>
          <p className={cell(r.b)}>{r.b}</p>
        </div>
      </div>
    ))}
  </div>
);
