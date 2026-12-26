import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { CALCULATORS_NOTE, type CalculatorMeta } from "@/lib/calculators";
import { INDICATIVE_NOTE } from "@/lib/systems";

// Shared building blocks for the facade calculators (src/pages/CalculatorPage.tsx).
// Inputs are kept as the text the visitor typed, so a field can be empty mid-edit
// without snapping back; the numbers are parsed and checked on every render.

export interface FieldSpec<K extends string> {
  key: K;
  label: string;
  unit?: string;
  min: number;
  /** true: the value must be greater than min, not equal to it. */
  above?: boolean;
  max?: number;
  step?: number;
  integer?: boolean;
  hint?: string;
}

export function useCalcFields<T extends { [K in keyof T]: number }>(
  defaults: T,
  specs: FieldSpec<Extract<keyof T, string>>[]
) {
  const initial = () =>
    Object.fromEntries(Object.entries(defaults).map(([k, v]) => [k, String(v)])) as Record<keyof T, string>;
  const [raw, setRaw] = useState(initial);

  const { values, errors } = useMemo(() => {
    const values = { ...defaults };
    const errors: Partial<Record<keyof T, string>> = {};
    for (const s of specs) {
      const text = raw[s.key].trim();
      const n = Number(text);
      let err = "";
      if (text === "" || !Number.isFinite(n)) err = "Enter a number.";
      else if (s.above ? n <= s.min : n < s.min) err = s.above ? `Must be more than ${s.min}.` : `Must be at least ${s.min}.`;
      else if (s.max !== undefined && n > s.max) err = `Must be ${s.max} or less.`;
      else if (s.integer && !Number.isInteger(n)) err = "Enter a whole number.";
      if (err) errors[s.key] = err;
      else (values as Record<string, number>)[s.key] = n;
    }
    return { values: values as T, errors };
  }, [raw, defaults, specs]);

  return {
    raw,
    values,
    errors,
    valid: Object.keys(errors).length === 0,
    set: (key: keyof T, v: string) => setRaw((r) => ({ ...r, [key]: v })),
    reset: () => setRaw(initial()),
  };
}

const inputCls =
  // 16px on phones stops iOS zooming on focus; 14px from sm: up.
  "w-full rounded-md border bg-ink px-4 py-3 text-base text-cream tabular-nums transition-colors placeholder:text-cream/30 focus:outline-none focus:ring-1 sm:text-sm";
const labelCls = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-wide2 text-cream/60";

export function NumberField<K extends string>({
  id,
  spec,
  value,
  error,
  onChange,
}: {
  id: string;
  spec: FieldSpec<K>;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const hintId = `${id}-hint`;
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {spec.label}
        {spec.unit && <span className="ml-1.5 normal-case tracking-normal text-cream/40">({spec.unit})</span>}
      </label>
      <input
        id={id}
        type="number"
        inputMode={spec.integer ? "numeric" : "decimal"}
        min={spec.min}
        max={spec.max}
        step={spec.step ?? "any"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || spec.hint ? hintId : undefined}
        className={clsx(
          inputCls,
          error ? "border-red-400/70 focus:border-red-400 focus:ring-red-400" : "border-cream/15 focus:border-gold focus:ring-gold"
        )}
      />
      {(error || spec.hint) && (
        <p id={hintId} className={clsx("mt-1.5 text-xs leading-relaxed", error ? "text-red-300" : "text-cream/45")}>
          {error || spec.hint}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  id,
  label,
  value,
  options,
  onChange,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={clsx(inputCls, "border-cream/15 focus:border-gold focus:ring-gold")}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-cream/45">
          {hint}
        </p>
      )}
    </div>
  );
}

/** A titled group of inputs. */
export function FieldGroup({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <fieldset className="rounded-lg border border-cream/10 p-5 md:p-6">
      <legend className="px-2 font-display text-xl text-cream">{title}</legend>
      {note && <p className="mb-5 text-sm leading-relaxed text-cream/55">{note}</p>}
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export interface ResultRow {
  label: string;
  value: string;
  sub?: string;
}

export interface MethodStep {
  label: string;
  formula: string;
}

interface CalcLayoutProps {
  meta: CalculatorMeta;
  inputs: ReactNode;
  valid: boolean;
  headline: { label: string; value: string; unit?: string };
  rows: ResultRow[];
  /** A plain warning under the results (e.g. over the reference ratio). */
  warning?: string;
  /** Drawing shown above the results. Decorative: the numbers carry the meaning. */
  figure?: ReactNode;
  method: MethodStep[];
  /** Plain text sent with the enquiry. */
  context: string;
  onReset: () => void;
  /** Wording for tools that are not quantity estimates (e.g. the unit converter). Defaults suit the calculators. */
  copy?: Partial<typeof DEFAULT_COPY>;
}

const DEFAULT_COPY = {
  note: CALCULATORS_NOTE,
  cta: "Discuss these figures",
  heading: "Turn the estimate into",
  accent: "real numbers.",
  lead: "Send us the drawings or a short brief. Your calculator inputs and results go with your message, so we start from where you are.",
  contextNote: "Your calculator inputs and results are added to this message.",
};

/**
 * The tool, then how it was worked out and what it leaves out, then a prefilled enquiry.
 * Results are never gated: they show as the visitor types.
 */
export function CalcLayout({
  meta,
  inputs,
  valid,
  headline,
  rows,
  warning,
  figure,
  method,
  context,
  onReset,
  copy: copyIn,
}: CalcLayoutProps) {
  const copy = { ...DEFAULT_COPY, ...copyIn };
  return (
    <>
      <section className="bg-ink py-16 md:py-24">
        <div className="container-content">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()} aria-label={`${meta.name} inputs`}>
              {inputs}
              <button
                type="button"
                onClick={onReset}
                className="text-xs font-semibold uppercase tracking-wide2 text-cream/50 transition-colors hover:text-cream"
              >
                Reset to the example
              </button>
            </form>

            <aside aria-live="polite" className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-gold/25 bg-ink-soft p-6 md:p-8">
                <p className="eyebrow">Results</p>
                {valid ? (
                  <>
                    {figure && <div className="mt-6">{figure}</div>}
                    <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-wide2 text-sand">
                      {headline.label}
                    </p>
                    <p className="mt-1 font-display text-5xl leading-none text-cream lining-nums tabular-nums md:text-6xl">
                      {headline.value}
                      {headline.unit && <span className="ml-2 text-2xl text-gold-soft md:text-3xl">{headline.unit}</span>}
                    </p>
                    <dl className="mt-7 divide-y divide-cream/10 border-t border-cream/10">
                      {rows.map((r) => (
                        <div key={r.label} className="flex items-baseline justify-between gap-6 py-3">
                          <dt className="text-sm text-cream/60">{r.label}</dt>
                          <dd className="text-right tabular-nums">
                            <span className="text-sm font-semibold text-cream">{r.value}</span>
                            {r.sub && <span className="block text-xs text-cream/45">{r.sub}</span>}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    {warning && (
                      <p className="mt-5 rounded-md border border-gold/40 bg-gold/10 px-4 py-3 text-sm leading-relaxed text-gold-soft">
                        {warning}
                      </p>
                    )}
                    <a href="#enquire" className="btn-gold mt-7 w-full">
                      {copy.cta}
                    </a>
                  </>
                ) : (
                  <p className="mt-4 text-pretty leading-relaxed text-cream/60">
                    Check the highlighted field. The results appear as soon as every value is valid.
                  </p>
                )}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-cream/45">{copy.note}</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-ink-soft py-20 md:py-24">
        <div className="container-content grid gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-3xl text-cream md:text-4xl">How it was worked out</h2>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              The same steps, with your numbers. Nothing is hidden and nothing is priced.
            </p>
            {valid ? (
              <ol className="mt-8 space-y-5">
                {method.map((m, i) => (
                  <li key={m.label} className="grid grid-cols-[2rem_1fr] gap-x-2">
                    <span className="font-display text-xl leading-6 text-gold">{i + 1}.</span>
                    <div>
                      <p className="text-sm font-semibold text-cream">{m.label}</p>
                      <p className="mt-1 break-words text-sm leading-relaxed text-cream/60 tabular-nums">{m.formula}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-8 text-sm text-cream/50">The steps appear once every value is valid.</p>
            )}
          </Reveal>
          <Reveal delay={90}>
            <h2 className="font-display text-3xl text-cream md:text-4xl">What it leaves out</h2>
            <ul className="mt-8 space-y-4">
              {meta.limits.map((l) => (
                <li key={l} className="flex gap-3 text-sm leading-relaxed text-cream/65">
                  <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-gold" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs leading-relaxed text-cream/45">{INDICATIVE_NOTE}</p>
          </Reveal>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-24 bg-ink py-20 md:py-28">
        <div className="container-content grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Next step</span>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] text-cream">
              {copy.heading} <span className="italic text-gold-soft">{copy.accent}</span>
            </h2>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-cream/70">
              {copy.lead}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/55">
              Have more to tell us?{" "}
              <Link to="/facade-quotation" className="text-gold hover:text-gold-soft">Request a facade quotation</Link>:
              it covers systems, drawings, performance, glass and programme.
            </p>
          </div>
          <div className="lg:col-span-7">
            <Reveal variant="scale">
              <div className="rounded-xl border border-cream/10 bg-cream/[0.03] p-6 md:p-8">
                <EnquiryForm
                  context={valid ? context : undefined}
                  contextNote={copy.contextNote}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
