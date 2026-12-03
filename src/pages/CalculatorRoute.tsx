import { useEffect, useState } from "react";

type CalculatorModule = typeof import("./CalculatorPage");

/**
 * The calculator pages (tools, maths and copy) load on demand, exactly like the city pages
 * (see LocationRoute.tsx), so the main script stays inside its budget:
 *
 *  - Server / prerender: entry-server.tsx registers the module up front (setCalculatorModule).
 *  - Browser, landing on /calculators/<tool>: main.tsx awaits preloadCalculator() before
 *    hydrating, so the first client render equals the prerendered HTML.
 *  - Browser, arriving from another page: the chunk is fetched on first visit, with an empty
 *    placeholder of the right height meanwhile.
 *
 * The /calculators hub is NOT behind this: it only needs lib/calculator-index.ts.
 */
let loaded: CalculatorModule | undefined;
let loading: Promise<CalculatorModule> | undefined;

export const setCalculatorModule = (m: CalculatorModule) => {
  loaded = m;
};

export const preloadCalculator = (): Promise<CalculatorModule> =>
  (loading ??= import("./CalculatorPage").then((m) => (loaded = m)));

export default function CalculatorRoute() {
  const [mod, setMod] = useState<CalculatorModule | undefined>(loaded);

  useEffect(() => {
    if (mod) return;
    let live = true;
    preloadCalculator().then((m) => live && setMod(m));
    return () => {
      live = false;
    };
  }, [mod]);

  if (!mod) return <div aria-hidden className="min-h-[70vh] bg-ink" />;
  const Page = mod.default;
  return <Page />;
}
