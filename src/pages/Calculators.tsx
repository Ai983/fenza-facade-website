import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import { CALCULATOR_INDEX as CALCULATORS, CALCULATORS_NOTE } from "@/lib/calculator-index";
import { buildBreadcrumb } from "@/lib/seo";
import { imgUrl } from "@/lib/systems";

/** /calculators: the facade calculators, one card each. Cards come from CALCULATORS. */
export default function Calculators() {
  return (
    <>
      <Seo
        title="Facade Calculators: Glazing and Cladding"
        description="Free facade calculators: glazed area and window-to-wall ratio, glass weight, cladding sheets, sealant quantity and a unit converter. No prices, no sign-up."
        path="/calculators"
        image="/og/calculators.jpg"
        schema={[
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Calculators", path: "/calculators" },
          ]),
        ]}
      />

      <PageHero
        image="calculators-hero"
        focus="50% 15%"
        eyebrow="Tools"
        title={
          <>
            Facade calculators, <span className="italic text-gold-soft">every step shown.</span>
          </>
        }
        intro="Quick, honest quantities for the early stage of a facade: how much glass, what it weighs, how many cladding sheets, how much sealant, and unit conversions. No prices, no sign-up, and the working is on the page."
        breadcrumb={[
          { name: "Home", to: "/" },
          { name: "Calculators", to: "/calculators" },
        ]}
      />

      <section className="bg-ink py-16 md:py-24">
        <div className="container-content">
          <div className="grid gap-6 md:grid-cols-3">
            {CALCULATORS.map((c, i) => (
              <Reveal key={c.slug} delay={i * 90}>
                <Link
                  to={`/calculators/${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-cream/10 bg-ink-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={imgUrl(c.card)}
                      alt=""
                      width={720}
                      height={480}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="font-display text-2xl text-cream">{c.name}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-cream/60">{c.blurb}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {c.outputs.map((o) => (
                        <li
                          key={o}
                          className="rounded-full border border-gold/25 px-3 py-1 text-[0.62rem] uppercase tracking-wide2 text-gold"
                        >
                          {o}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto pt-7 text-xs font-semibold uppercase tracking-wide2 text-gold transition-transform duration-300 group-hover:translate-x-1">
                      Open the calculator →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-cream/45">{CALCULATORS_NOTE}</p>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-ink-soft py-20 md:py-24">
        <div className="container-content max-w-3xl">
          <h2 className="font-display text-3xl text-cream md:text-4xl">Past the estimate?</h2>
          <p className="mt-5 text-pretty leading-relaxed text-cream/70">
            When there are drawings, the quantities come from the shop drawings and the panel and
            glass schedules. Find the right system first, or send us the project.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/system-selector" className="btn-outline">
              System selector
            </Link>
            <Link to="/contact" className="btn-gold">
              Discuss your project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
