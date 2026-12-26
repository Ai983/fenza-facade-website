import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import { buildBreadcrumb } from "@/lib/seo";
import { HOME_FAQS, LOCATIONS_FAQS, QUALITY_FAQS, SECTORS_FAQS, TESTING_FAQS } from "@/lib/page-faqs";
import { SYSTEMS } from "@/lib/systems";
import { CALCULATORS } from "@/lib/calculators";
import { RFQ_FAQ, RFQ_PATH } from "@/lib/rfq";

// /faq: every question already answered somewhere on the site, in one place. Nothing is written here:
// each list is imported from the page that shows it, and each answer links back to that page.
// No FAQPage markup on this page: the source pages carry it, and Google asks for one instance only.

interface Qa {
  question: string;
  answer: string;
}
interface Group {
  id: string;
  title: string;
  /** Sub-lists, each with the page it comes from. */
  parts: { from: string; to: string; items: Qa[] }[];
}

const GROUPS: Group[] = [
  { id: "about", title: "About Fenza", parts: [{ from: "Home", to: "/", items: HOME_FAQS }] },
  {
    id: "where",
    title: "Where we work and what we build for",
    parts: [
      { from: "Locations", to: "/locations", items: LOCATIONS_FAQS },
      { from: "Sectors", to: "/sectors", items: SECTORS_FAQS },
    ],
  },
  {
    id: "systems",
    title: "Facade systems",
    parts: SYSTEMS.filter((s) => s.faqs.length > 0).map((s) => ({
      from: s.name,
      to: `/systems/${s.slug}`,
      items: s.faqs.map((f) => ({ question: f.q, answer: f.a })),
    })),
  },
  {
    id: "testing",
    title: "Testing, quality and safety",
    parts: [
      { from: "How facades are tested", to: "/testing", items: TESTING_FAQS },
      { from: "Quality & Safety", to: "/quality-safety", items: QUALITY_FAQS },
    ],
  },
  {
    id: "calculators",
    title: "Facade calculators",
    parts: CALCULATORS.map((c) => ({ from: c.name, to: `/calculators/${c.slug}`, items: c.faq })),
  },
  {
    id: "quotation",
    title: "Requesting a quotation",
    parts: [{ from: "Request a facade quotation", to: RFQ_PATH, items: RFQ_FAQ }],
  },
];

const total = GROUPS.reduce((n, g) => n + g.parts.reduce((m, p) => m + p.items.length, 0), 0);

export default function Faq() {
  return (
    <>
      <Seo
        title="Facade FAQs: Systems, Testing, Quotations"
        description="Answers to common questions about Fenza's facade systems, testing, calculators, quotation requests and where we work, gathered from across the site."
        path="/faq"
        image="/og/systems-hero.jpg"
        schema={[
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
        ]}
      />

      <PageHero
        image="systems-hero"
        eyebrow="FAQ"
        title={
          <>
            Questions, <span className="italic text-gold-soft">answered.</span>
          </>
        }
        intro={`${total} answers from across the site, in one place. Each one links back to the page it comes from.`}
        breadcrumb={[
          { name: "Home", to: "/" },
          { name: "FAQ", to: "/faq" },
        ]}
      />

      <section className="bg-ink py-16 md:py-24">
        <div className="container-content grid gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Topics</p>
            <ul className="mt-5 space-y-2.5">
              {GROUPS.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="text-sm text-cream/70 transition-colors hover:text-gold">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-16">
            {GROUPS.map((g) => (
              <div key={g.id} id={g.id} className="scroll-mt-28">
                <h2 className="font-display text-3xl text-cream md:text-4xl">{g.title}</h2>
                {g.parts.map((p) => (
                  <div key={p.to} className="mt-8">
                    <h3 className="text-[0.7rem] font-semibold uppercase tracking-wide2 text-sand">
                      <Link to={p.to} className="hover:text-gold">
                        {p.from} →
                      </Link>
                    </h3>
                    <div className="mt-3 divide-y divide-cream/10 border-y border-cream/10">
                      {p.items.map((q) => (
                        <details key={q.question} className="group py-4">
                          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-xl text-cream [&::-webkit-details-marker]:hidden">
                            {q.question}
                            <span aria-hidden className="mt-1 text-gold transition-transform group-open:rotate-45">
                              +
                            </span>
                          </summary>
                          <p className="mt-3 text-pretty text-sm leading-relaxed text-cream/65">{q.answer}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}

            <div className="rounded-lg border border-cream/10 p-6 md:p-8">
              <h2 className="font-display text-2xl text-cream">More answers</h2>
              <p className="mt-3 text-sm leading-relaxed text-cream/65">
                Each <Link to="/locations" className="text-gold hover:text-gold-soft">city page</Link> answers
                questions about facades in that city, and every{" "}
                <Link to="/journal" className="text-gold hover:text-gold-soft">Journal</Link> guide ends with its
                own questions. Still not answered?{" "}
                <Link to="/contact" className="text-gold hover:text-gold-soft">Ask us</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
