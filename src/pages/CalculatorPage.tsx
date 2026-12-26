import { Link, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import NotFound from "./NotFound";
import {
  CladdingCalculator,
  GlassWeightCalculator,
  GlazingCalculator,
  SealantCalculator,
  UnitConverter,
} from "@/components/FacadeCalculators";
import { CALCULATORS, CALCULATOR_BY_SLUG, type CalculatorSlug } from "@/lib/calculators";
import { buildBreadcrumb, buildFaqSchema } from "@/lib/seo";

const TOOLS: Record<CalculatorSlug, () => JSX.Element> = {
  "facade-glazing": GlazingCalculator,
  "glass-weight": GlassWeightCalculator,
  "cladding-panels": CladdingCalculator,
  "sealant-quantity": SealantCalculator,
  "facade-unit-converter": UnitConverter,
};

/** /calculators/:slug: one facade calculator, its method, limits, FAQ and an enquiry. */
export default function CalculatorPage() {
  const { slug } = useParams<{ slug: string }>();
  const meta = slug ? CALCULATOR_BY_SLUG[slug] : undefined;
  if (!meta) return <NotFound />;

  const Tool = TOOLS[meta.slug];
  const path = `/calculators/${meta.slug}`;
  const others = CALCULATORS.filter((c) => c.slug !== meta.slug);

  return (
    <>
      <Seo
        title={meta.seoTitle}
        description={meta.description}
        path={path}
        image={meta.og}
        schema={[
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Calculators", path: "/calculators" },
            { name: meta.name, path },
          ]),
          buildFaqSchema(meta.faq),
        ]}
      />

      <PageHero
        image={meta.hero}
        eyebrow="Calculator"
        title={
          <>
            {meta.lead} <span className="italic text-gold-soft">{meta.accent}</span>
          </>
        }
        intro={meta.intro}
        breadcrumb={[
          { name: "Home", to: "/" },
          { name: "Calculators", to: "/calculators" },
          { name: meta.name, to: path },
        ]}
      />

      {/* key: a fresh tool (and fresh inputs) when moving between calculators */}
      <Tool key={meta.slug} />

      <section className="border-t border-cream/10 bg-ink-soft py-20 md:py-24">
        <div className="container-content grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl text-cream md:text-4xl">Questions</h2>
            <div className="mt-8 divide-y divide-cream/10 border-y border-cream/10">
              {meta.faq.map((q) => (
                <div key={q.question} className="py-6">
                  <h3 className="font-display text-xl text-cream">{q.question}</h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-cream/65">{q.answer}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-12 lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-2xl text-cream">Read next</h2>
              <ul className="mt-5 space-y-3">
                {meta.related.map((l) => (
                  <li key={l.to}>
                    {/^https?:/.test(l.to) ? (
                      <a href={l.to} target="_blank" rel="noopener noreferrer" className="text-sm text-cream/70 transition-colors hover:text-gold">
                        {l.label} ↗
                      </a>
                    ) : (
                      <Link to={l.to} className="text-sm text-cream/70 transition-colors hover:text-gold">
                        {l.label} →
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-2xl text-cream">Other calculators</h2>
              <ul className="mt-5 space-y-4">
                {others.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/calculators/${c.slug}`}
                      className="group block rounded-lg border border-cream/10 bg-ink p-5 transition-colors hover:border-gold/40"
                    >
                      <span className="font-display text-xl text-cream group-hover:text-gold">{c.name}</span>
                      <span className="mt-1 block text-sm text-cream/55">{c.blurb}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
