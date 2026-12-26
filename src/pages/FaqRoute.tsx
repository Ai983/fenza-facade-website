import { useEffect, useState } from "react";

type FaqModule = typeof import("./Faq");

/**
 * The FAQ hub loads on demand (it pulls in the calculator and quotation data), like the calculators
 * (see CalculatorRoute.tsx): entry-server.tsx registers it for the prerender, main.tsx preloads it
 * before hydrating /faq, and client navigation fetches it on first visit.
 */
let loaded: FaqModule | undefined;
let loading: Promise<FaqModule> | undefined;

export const setFaqModule = (m: FaqModule) => {
  loaded = m;
};

export const preloadFaq = (): Promise<FaqModule> =>
  (loading ??= import("./Faq").then((m) => (loaded = m)));

export default function FaqRoute() {
  const [mod, setMod] = useState<FaqModule | undefined>(loaded);

  useEffect(() => {
    if (mod) return;
    let live = true;
    preloadFaq().then((m) => live && setMod(m));
    return () => {
      live = false;
    };
  }, [mod]);

  if (!mod) return <div aria-hidden className="min-h-[70vh] bg-ink" />;
  const Page = mod.default;
  return <Page />;
}
