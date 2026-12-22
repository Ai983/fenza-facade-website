import { useEffect, useState } from "react";

type RfqModule = typeof import("./RfqBuilder");

/**
 * The facade quotation request (RFQ builder) loads on demand, like the calculators (see CalculatorRoute.tsx), so the main
 * script stays inside its budget: entry-server.tsx registers it for the prerender, main.tsx
 * preloads it before hydrating /facade-quotation, and client navigation fetches it on first visit.
 */
let loaded: RfqModule | undefined;
let loading: Promise<RfqModule> | undefined;

export const setRfqModule = (m: RfqModule) => {
  loaded = m;
};

export const preloadRfq = (): Promise<RfqModule> =>
  (loading ??= import("./RfqBuilder").then((m) => (loaded = m)));

export default function RfqRoute() {
  const [mod, setMod] = useState<RfqModule | undefined>(loaded);

  useEffect(() => {
    if (mod) return;
    let live = true;
    preloadRfq().then((m) => live && setMod(m));
    return () => {
      live = false;
    };
  }, [mod]);

  if (!mod) return <div aria-hidden className="min-h-[70vh] bg-ink" />;
  const Page = mod.default;
  return <Page />;
}
