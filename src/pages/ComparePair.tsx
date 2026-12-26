import { Link, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import NotFound from "./NotFound";
import { CompareRows, SystemHead, buildRows } from "@/components/CompareTable";
import { COMPARE_PAIRS, getPair, pairPath } from "@/lib/compare-pairs";
import { INDICATIVE_NOTE, getSystem, ogUrl } from "@/lib/systems";
import { buildBreadcrumb } from "@/lib/seo";

/** Search description for a pair page (120-160 characters; checked by the audit). */
export const pairDescription = (title: string) =>
  `${title}: two Fenza system families side by side, from typical data and variants to every listed specification.`;

/**
 * /compare/<a>-vs-<b>: a fixed, indexable version of /compare-systems for pairs people weigh up.
 * Everything comes from the two system entries in lib/systems.ts; no new claims.
 */
export default function ComparePair() {
  const { pair: key } = useParams<{ pair: string }>();
  const pair = getPair(key);
  const sa = pair && getSystem(pair.a);
  const sb = pair && getSystem(pair.b);
  if (!pair || !sa || !sb) return <NotFound />;

  const path = pairPath(pair);
  const [left, right] = pair.title.split(" vs ");
  const others = COMPARE_PAIRS.filter((p) => p !== pair);

  return (
    <>
      <Seo
        title={pair.title}
        description={pairDescription(pair.title)}
        path={path}
        image={ogUrl(sa.slug)}
        schema={[
          buildBreadcrumb([
            { name: "Home", path: "/" },
            { name: "Compare systems", path: "/compare-systems" },
            { name: pair.title, path },
          ]),
        ]}
      />

      <PageHero
        image={sa.hero}
        eyebrow="Compare"
        title={
          <>
            {left} <span className="italic text-gold-soft">vs {right}.</span>
          </>
        }
        intro={`Two Fenza system families side by side, using the same indicative data as their own pages: ${sa.name} and ${sb.name}.`}
        breadcrumb={[
          { name: "Home", to: "/" },
          { name: "Compare systems", to: "/compare-systems" },
          { name: pair.title, to: path },
        ]}
      />

      <section className="bg-ink py-16 md:py-24">
        <div className="container-content">
          <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-2 gap-5 md:gap-8">
              <SystemHead s={sa} />
              <SystemHead s={sb} />
            </div>
            <h2 className="mt-12 font-display text-3xl text-cream md:text-4xl">Side by side</h2>
            <div className="mt-6">
              <CompareRows rows={buildRows(sa, sb)} as="h3" />
            </div>
            <Reveal>
              <p className="mt-10 text-xs leading-relaxed text-cream/45">{INDICATIVE_NOTE}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-cream/10 bg-ink-soft py-20 md:py-24">
        <div className="container-content grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-cream md:text-4xl">Read more</h2>
            <ul className="mt-6 space-y-3">
              {pair.guides.map((g) => (
                <li key={g.slug}>
                  <Link to={`/journal/${g.slug}`} className="text-cream/75 transition-colors hover:text-gold">
                    {g.label} →
                  </Link>
                </li>
              ))}
              <li>
                <Link to={`/systems/${sa.slug}`} className="text-cream/75 transition-colors hover:text-gold">
                  {sa.name} →
                </Link>
              </li>
              <li>
                <Link to={`/systems/${sb.slug}`} className="text-cream/75 transition-colors hover:text-gold">
                  {sb.name} →
                </Link>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/facade-quotation" className="btn-gold">
                Request a quotation
              </Link>
              <Link to={`/compare-systems?a=${sa.slug}&b=${sb.slug}`} className="btn-outline">
                Compare other systems
              </Link>
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl text-cream md:text-4xl">Other comparisons</h2>
            <ul className="mt-6 space-y-3">
              {others.map((p) => (
                <li key={pairPath(p)}>
                  <Link to={pairPath(p)} className="text-cream/75 transition-colors hover:text-gold">
                    {p.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
