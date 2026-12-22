import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import { buildBreadcrumb, buildFaqSchema } from "@/lib/seo";
import {
  ACCESS_OPTIONS,
  BUILDING_OPTIONS,
  CITY_OPTIONS,
  COATING_OPTIONS,
  DOCUMENT_OPTIONS,
  EMPTY_ANSWERS,
  FINISH_OPTIONS,
  GLASS_TYPE_OPTIONS,
  NOT_KNOWN,
  PEOPLE_OPTIONS,
  RFQ_FAQ,
  RFQ_GUIDE_PATH,
  RFQ_PATH,
  RFQ_SECTIONS,
  STAGE_OPTIONS,
  STORAGE_OPTIONS,
  STRUCTURE_OPTIONS,
  SYSTEM_GROUPS,
  TEST_OPTIONS,
  buildRfqText,
  cityName,
  numberError,
  type NumberKey,
  type Option,
  type RfqAnswers,
} from "@/lib/rfq";

// /facade-quotation (the facade quotation request, internally "RFQ"). SEND-ONLY by design (see lib/rfq.ts): the page shows progress, never the assembled
// RFQ, and offers no copy, print or download. The RFQ text only goes into the enquiry payload.

const inputCls =
  // 16px on phones stops iOS zooming on focus; 14px from sm: up.
  "w-full rounded-md border border-cream/15 bg-ink px-4 py-3 text-base text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold sm:text-sm";
const labelCls = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-wide2 text-cream/60";
const hintCls = "mt-1.5 text-xs leading-relaxed text-cream/45";

function Field({ label, htmlFor, hint, error, children }: { label: string; htmlFor?: string; hint?: ReactNode; error?: string; children: ReactNode }) {
  return (
    <div>
      {htmlFor ? (
        <label htmlFor={htmlFor} className={labelCls}>
          {label}
        </label>
      ) : (
        <p className={labelCls}>{label}</p>
      )}
      {children}
      {(error || hint) && <p className={clsx(hintCls, error && "!text-red-300")}>{error || hint}</p>}
    </div>
  );
}

/** Buttons for one answer; tapping the chosen one again clears it. */
function Choice({ options, value, onChange, label }: { options: Option[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(value === o.value ? "" : o.value)}
          className={clsx(
            "rounded-full border px-4 py-2.5 text-left text-sm transition-colors",
            value === o.value ? "border-gold bg-gold text-ink" : "border-cream/20 text-cream/75 hover:border-gold hover:text-gold"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Buttons for several answers. A NOT_KNOWN option excludes the others. */
function Multi({ options, values, onChange, label }: { options: Option[]; values: string[]; onChange: (v: string[]) => void; label: string }) {
  const toggle = (v: string) => {
    if (values.includes(v)) return onChange(values.filter((x) => x !== v));
    if (v === NOT_KNOWN) return onChange([NOT_KNOWN]);
    onChange([...values.filter((x) => x !== NOT_KNOWN), v]);
  };
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={values.includes(o.value)}
          onClick={() => toggle(o.value)}
          className={clsx(
            "rounded-full border px-4 py-2.5 text-left text-sm transition-colors",
            values.includes(o.value) ? "border-gold bg-gold text-ink" : "border-cream/20 text-cream/75 hover:border-gold hover:text-gold"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function RfqBuilder() {
  const [a, setA] = useState<RfqAnswers>(EMPTY_ANSWERS);
  const [open, setOpen] = useState<string>(RFQ_SECTIONS[0].id);
  const set = <K extends keyof RfqAnswers>(k: K, v: RfqAnswers[K]) => setA((p) => ({ ...p, [k]: v }));

  const done = RFQ_SECTIONS.filter((s) => s.answered(a));
  const rfqText = useMemo(() => buildRfqText(a), [a]);
  const openIdx = RFQ_SECTIONS.findIndex((s) => s.id === open);
  const current = RFQ_SECTIONS[openIdx];

  const goNext = (idx: number) => {
    const next = RFQ_SECTIONS[idx + 1];
    if (next) setOpen(next.id);
    else {
      setOpen("");
      document.getElementById("send")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const num = (key: NumberKey, id: string, label: string, unit: string, hint?: ReactNode, disabled = false) => (
    <Field label={`${label} (${unit})`} htmlFor={id} hint={hint} error={numberError(key, a[key])}>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        step="any"
        value={a[key]}
        disabled={disabled}
        onChange={(e) => set(key, e.target.value)}
        className={clsx(inputCls, disabled && "opacity-40")}
      />
    </Field>
  );
  const text = (key: "projectName" | "cityOther" | "buildingOther" | "fire" | "glassNote" | "colour" | "budget" | "peopleNames", id: string, label: string, placeholder?: string, hint?: ReactNode) => (
    <Field label={label} htmlFor={id} hint={hint}>
      <input id={id} type="text" value={a[key]} placeholder={placeholder} onChange={(e) => set(key, e.target.value)} className={inputCls} />
    </Field>
  );
  const month = (key: "quoteBy" | "mockupBy" | "siteStart", id: string, label: string) => (
    <Field label={label} htmlFor={id}>
      <input id={id} type="month" value={a[key]} onChange={(e) => set(key, e.target.value)} className={inputCls} />
    </Field>
  );

  const bodies: Record<string, ReactNode> = {
    project: (
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">{text("projectName", "rfq-name", "Project name", "Optional")}</div>
        <div className="sm:col-span-2">
          <Field label="City">
            <Choice label="City" options={CITY_OPTIONS} value={a.city} onChange={(v) => set("city", v)} />
          </Field>
        </div>
        {a.city === "other" && <div className="sm:col-span-2">{text("cityOther", "rfq-city-other", "Which city?")}</div>}
        <div className="sm:col-span-2">
          <Field label="Building type">
            <Choice label="Building type" options={BUILDING_OPTIONS} value={a.building} onChange={(v) => set("building", v)} />
          </Field>
        </div>
        {a.building === "other" && <div className="sm:col-span-2">{text("buildingOther", "rfq-building-other", "What kind of building?")}</div>}
        {num("storeys", "rfq-storeys", "Storeys", "number")}
        {num("height", "rfq-height", "Building height", "m")}
        {num("floorHeight", "rfq-floor", "Floor-to-floor height", "m")}
        <div className="sm:col-span-2">
          <Field label="Stage">
            <Choice label="Stage" options={STAGE_OPTIONS} value={a.stage} onChange={(v) => set("stage", v)} />
          </Field>
        </div>
      </div>
    ),
    systems: (
      <div className="space-y-6">
        {SYSTEM_GROUPS.map((g) => (
          <Field key={g.category} label={g.category}>
            {/* Each group sees only its own picks; the other groups' picks are kept as they are. */}
            <Multi
              label={g.category}
              options={g.systems}
              values={a.systems.filter((s) => g.systems.some((o) => o.value === s))}
              onChange={(v) => {
                const others = a.systems.filter((s) => !g.systems.some((o) => o.value === s));
                set("systems", [...others, ...v]);
              }}
            />
          </Field>
        ))}
        <label className="flex items-center gap-3 text-sm text-cream/75">
          <input type="checkbox" checked={a.systemsNotSure} onChange={(e) => set("systemsNotSure", e.target.checked)} className="h-4 w-4 accent-[#C6A15B]" />
          Not sure yet which systems fit
        </label>
        <p className={hintCls}>
          The <Link to="/system-selector" className="text-gold hover:text-gold-soft">system selector</Link> points to the families worth a closer look.
        </p>
      </div>
    ),
    quantities: (
      <div className="grid gap-5 sm:grid-cols-2">
        {a.systems.length === 0 && (
          <p className="text-sm text-cream/55 sm:col-span-2">Choose systems in step 2 to add a quantity for each one.</p>
        )}
        {a.systems.map((s) => {
          const name = SYSTEM_GROUPS.flatMap((g) => g.systems).find((o) => o.value === s)?.label ?? s;
          return (
            <Field key={s} label={name} htmlFor={`rfq-q-${s}`}>
              <input
                id={`rfq-q-${s}`}
                type="text"
                value={a.quantities[s] ?? ""}
                placeholder="e.g. area in m² or a count"
                onChange={(e) => set("quantities", { ...a.quantities, [s]: e.target.value })}
                className={inputCls}
              />
            </Field>
          );
        })}
        <Field
          label="Total facade area"
          htmlFor="rfq-q-total"
          hint={<>Rough is fine. The <Link to="/calculators" className="text-gold hover:text-gold-soft">facade calculators</Link> can help.</>}
        >
          <input
            id="rfq-q-total"
            type="text"
            value={a.quantities.total ?? ""}
            placeholder="e.g. 1,200 m²"
            onChange={(e) => set("quantities", { ...a.quantities, total: e.target.value })}
            className={inputCls}
          />
        </Field>
      </div>
    ),
    documents: (
      <Field label="What you already have" hint="Tick what exists. This form cannot take files: if you have drawings, we will ask for them when we reply.">
        <Multi label="Documents" options={DOCUMENT_OPTIONS} values={a.documents} onChange={(v) => set("documents", v)} />
      </Field>
    ),
    performance: (
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {num("windLoad", "rfq-wind", "Design wind load", "kPa", <>From the structural engineer. <Link to="/glossary#wind-load" className="text-gold hover:text-gold-soft">What is it?</Link></>, a.windNotSet)}
          <label className="mt-3 flex items-center gap-3 text-sm text-cream/75">
            <input type="checkbox" checked={a.windNotSet} onChange={(e) => set("windNotSet", e.target.checked)} className="h-4 w-4 accent-[#C6A15B]" />
            Not set yet
          </label>
        </div>
        {num("uValue", "rfq-u", "U-value target", "W/m²K", <Link to="/glossary#u-value" className="text-gold hover:text-gold-soft">What is a U-value?</Link>)}
        {num("shgc", "rfq-shgc", "SHGC target", "0 to 1", <Link to="/glossary#solar-heat-gain" className="text-gold hover:text-gold-soft">What is solar heat gain?</Link>)}
        {num("acoustic", "rfq-acoustic", "Acoustic target", "dB")}
        <div className="sm:col-span-2">{text("fire", "rfq-fire", "Fire requirements", "As stated in the specification or by the fire consultant")}</div>
        <div className="sm:col-span-2">
          <Field label="Tests asked for" hint={<>What each test measures is on the <Link to="/testing" className="text-gold hover:text-gold-soft">Testing page</Link>.</>}>
            <Multi label="Tests" options={TEST_OPTIONS} values={a.tests} onChange={(v) => set("tests", v)} />
          </Field>
        </div>
      </div>
    ),
    glass: (
      <div className="space-y-5">
        <Field label="Glass type" hint={<>See <Link to="/glossary#laminated-glass" className="text-gold hover:text-gold-soft">laminated glass</Link> and <Link to="/glossary#double-glazed-unit" className="text-gold hover:text-gold-soft">double-glazed unit</Link> in the glossary.</>}>
          <Choice label="Glass type" options={GLASS_TYPE_OPTIONS} value={a.glassType} onChange={(v) => set("glassType", v)} />
        </Field>
        <Field label="Coating" hint={<Link to="/glossary#low-e-coating" className="text-gold hover:text-gold-soft">What is a low-E coating?</Link>}>
          <Choice label="Coating" options={COATING_OPTIONS} value={a.coating} onChange={(v) => set("coating", v)} />
        </Field>
        {text("glassNote", "rfq-glass-note", "Make-up, thickness, colour or specification reference", "Optional")}
      </div>
    ),
    finish: (
      <div className="space-y-5">
        <Field label="Finish" hint={<>The Journal compares <Link to="/journal/anodised-powder-coated-or-pvdf" className="text-gold hover:text-gold-soft">anodised, powder-coated and PVDF</Link>.</>}>
          <Choice label="Finish" options={FINISH_OPTIONS} value={a.finish} onChange={(v) => set("finish", v)} />
        </Field>
        {text("colour", "rfq-colour", "Colour", "e.g. a RAL code or a description")}
      </div>
    ),
    site: (
      <div className="space-y-5">
        <Field label="Structure">
          <Choice label="Structure" options={STRUCTURE_OPTIONS} value={a.structure} onChange={(v) => set("structure", v)} />
        </Field>
        <Field label="Access for installation">
          <Choice label="Access" options={ACCESS_OPTIONS} value={a.access} onChange={(v) => set("access", v)} />
        </Field>
        <Field label="Storage space on site">
          <Choice label="Storage space on site" options={STORAGE_OPTIONS} value={a.storage} onChange={(v) => set("storage", v)} />
        </Field>
      </div>
    ),
    programme: (
      <div className="grid gap-5 sm:grid-cols-3">
        {month("quoteBy", "rfq-quote-by", "Quote wanted by")}
        {month("mockupBy", "rfq-mockup-by", "Mock-up by")}
        {month("siteStart", "rfq-site-start", "Start on site")}
        <div className="sm:col-span-3">{text("budget", "rfq-budget", "Budget range", "Optional, if you can share it")}</div>
        <div className="sm:col-span-3">
          <Field label="Who else is involved">
            <Multi label="People involved" options={PEOPLE_OPTIONS} values={a.people} onChange={(v) => set("people", v)} />
          </Field>
        </div>
        <div className="sm:col-span-3">{text("peopleNames", "rfq-people", "Names or firms", "Optional")}</div>
      </div>
    ),
  };

  return (
    <>
      <Seo
        title="Request a Facade Quotation in India"
        description="Request a facade quotation for curtain wall, structural glazing, ACP cladding or aluminium windows: answer optional questions and send your RFQ to Fenza."
        path={RFQ_PATH}
        image="/og/j-what-to-send-a-facade-manufacturer.jpg"
        schema={[
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: "Request a quotation", path: RFQ_PATH },
          ]),
          buildFaqSchema(RFQ_FAQ),
        ]}
      />

      <PageHero
        image="j-quote-hero"
        eyebrow="Quotation request"
        title={
          <>
            Request a facade <span className="italic text-gold-soft">quotation.</span>
          </>
        }
        intro="Curtain wall, glazing, cladding, windows or doors: answer what you can, skip what you can't, and send it to Fenza. Every question is optional, so say what is undecided and we will work from what you have."
        breadcrumb={[
          { name: "Home", to: "/" },
          { name: "Resources", to: "/resources" },
          { name: "Request a quotation", to: RFQ_PATH },
        ]}
      />

      <section className="bg-ink py-16 md:py-24">
        <div className="container-content">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <div className="space-y-3">
              {RFQ_SECTIONS.map((s, i) => {
                const isOpen = open === s.id;
                const answered = s.answered(a);
                return (
                  <div key={s.id} className={clsx("rounded-lg border transition-colors", isOpen ? "border-gold/40 bg-ink-soft" : "border-cream/10")}>
                    <h2>
                      <button
                        type="button"
                        id={`rfq-h-${s.id}`}
                        aria-expanded={isOpen}
                        aria-controls={`rfq-p-${s.id}`}
                        onClick={() => setOpen(isOpen ? "" : s.id)}
                        className="flex w-full items-center gap-4 px-5 py-4 text-left md:px-6"
                      >
                        <span className="font-display text-xl text-gold">{i + 1}.</span>
                        <span className="flex-1 font-display text-xl text-cream md:text-2xl">{s.title}</span>
                        <span className={clsx("text-[0.62rem] font-semibold uppercase tracking-wide2", answered ? "text-gold" : "text-cream/35")}>
                          {answered ? "Answered" : "Optional"}
                        </span>
                      </button>
                    </h2>
                    <div id={`rfq-p-${s.id}`} role="region" aria-labelledby={`rfq-h-${s.id}`} hidden={!isOpen} className="px-5 pb-6 md:px-6">
                      {bodies[s.id]}
                      <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-cream/10 pt-5">
                        <button type="button" onClick={() => goNext(i)} className="btn-gold !px-6 !py-3">
                          {i === RFQ_SECTIONS.length - 1 ? "Continue to send" : "Next"}
                        </button>
                        {!answered && (
                          <button type="button" onClick={() => goNext(i)} className="text-xs font-semibold uppercase tracking-wide2 text-cream/50 hover:text-cream">
                            Skip
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-gold/25 bg-ink-soft p-6 md:p-8">
                <p className="eyebrow">Your request</p>
                <p className="mt-4 font-display text-4xl text-cream lining-nums" aria-live="polite">
                  {done.length} <span className="text-xl text-cream/55">of {RFQ_SECTIONS.length} sections answered</span>
                </p>
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-cream/10" aria-hidden>
                  <div className="h-full bg-gold transition-[width] duration-500" style={{ width: `${(done.length / RFQ_SECTIONS.length) * 100}%` }} />
                </div>
                <ol className="mt-6 space-y-1.5">
                  {RFQ_SECTIONS.map((s, i) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => setOpen(s.id)}
                        className={clsx("flex w-full items-center gap-3 rounded px-1 py-1 text-left text-sm transition-colors hover:text-gold", open === s.id ? "text-cream" : "text-cream/60")}
                      >
                        <span aria-hidden className={clsx("flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[0.6rem]", s.answered(a) ? "border-gold bg-gold text-ink" : "border-cream/25")}>
                          {s.answered(a) ? "✓" : ""}
                        </span>
                        <span>
                          {i + 1}. {s.title}
                          <span className="sr-only">{s.answered(a) ? " (answered)" : " (not answered)"}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
                {current && <p className="mt-6 border-t border-cream/10 pt-5 text-sm leading-relaxed text-cream/60">{current.hint}</p>}
                <a href="#send" className="btn-gold mt-6 w-full">Send to Fenza</a>
                <p className="mt-4 text-xs leading-relaxed text-cream/45">
                  Your answers go only to Fenza. This page does not produce a copy to download.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="send" className="scroll-mt-24 border-t border-cream/10 bg-ink-soft py-20 md:py-24">
        <div className="container-content grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Send</span>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] text-cream">
              Send your request <span className="italic text-gold-soft">to Fenza.</span>
            </h2>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-cream/70">
              Add your details and send. {done.length > 0
                ? `Your answers to ${done.length} of ${RFQ_SECTIONS.length} sections go with it.`
                : "You have not answered any sections yet; you can still send a short message."}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/55">
              Not sure what to include? Read{" "}
              <Link to={RFQ_GUIDE_PATH} className="text-gold hover:text-gold-soft">what to send a facade manufacturer</Link>.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-cream/10 bg-cream/[0.03] p-6 md:p-8">
              <EnquiryForm
                sendOnly
                city={cityName(a)}
                context={rfqText}
                contextNote="Your answers are added to this message."
                messageRequired={false}
                messageLabel="Anything else? (optional)"
                messagePlaceholder="Assumptions, open questions, anything we should know."
                submitLabel="Send request"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-ink py-20 md:py-24">
        <div className="container-content max-w-3xl">
          <h2 className="font-display text-3xl text-cream md:text-4xl">What a facade quotation request should include</h2>
          <p className="mt-4 text-pretty leading-relaxed text-cream/65">
            The more of these a manufacturer has, the closer the first offer gets to a firm price. None of
            them is required to start: send what you have and say what is undecided.
          </p>
          <ol className="mt-8 space-y-4">
            {RFQ_SECTIONS.map((s, i) => (
              <li key={s.id} className="grid grid-cols-[2rem_1fr] gap-x-2">
                <span className="font-display text-xl leading-6 text-gold">{i + 1}.</span>
                <div>
                  <p className="font-semibold text-cream">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-cream/60">{s.hint}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-cream/55">
            More detail in the Journal:{" "}
            <Link to={RFQ_GUIDE_PATH} className="text-gold hover:text-gold-soft">what to send a facade manufacturer</Link>.
          </p>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-ink-soft py-20 md:py-24">
        <div className="container-content max-w-3xl">
          <h2 className="font-display text-3xl text-cream md:text-4xl">Questions</h2>
          <div className="mt-8 divide-y divide-cream/10 border-y border-cream/10">
            {RFQ_FAQ.map((q) => (
              <div key={q.question} className="py-6">
                <h3 className="font-display text-xl text-cream">{q.question}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-cream/65">{q.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
