import ReactDOMServer from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import ServerApp from "./ServerApp";
import * as JournalPages from "./pages/JournalPages";
import { setJournalModule } from "./pages/JournalRoute";
import * as LocationPage from "./pages/Location";
import { setLocationModule } from "./pages/LocationRoute";
import * as CalculatorPage from "./pages/CalculatorPage";
import { setCalculatorModule } from "./pages/CalculatorRoute";
import * as RfqPage from "./pages/RfqBuilder";
import { setRfqModule } from "./pages/RfqRoute";
import * as FaqPage from "./pages/Faq";
import { setFaqModule } from "./pages/FaqRoute";

// The Journal loads on demand in the browser, but the prerender renders it eagerly (see JournalRoute.tsx).
setJournalModule(JournalPages);
// Likewise the city pages (see LocationRoute.tsx).
setLocationModule(LocationPage);
// And the calculators (see CalculatorRoute.tsx).
setCalculatorModule(CalculatorPage);
// And the facade quotation request (see RfqRoute.tsx).
setRfqModule(RfqPage);
// And the FAQ hub (see FaqRoute.tsx).
setFaqModule(FaqPage);

export { getAllRoutes } from "./lib/routes";
export { buildSitemapXml } from "./lib/sitemap";

export function render(url: string) {
  const helmetContext: Record<string, unknown> = {};

  const html = ReactDOMServer.renderToString(
    <StaticRouter location={url}>
      <ServerApp helmetContext={helmetContext} />
    </StaticRouter>
  );

  const { helmet } = helmetContext as {
    helmet: Record<string, { toString(): string }>;
  };

  const headTags = helmet
    ? [
        helmet.title?.toString() ?? "",
        helmet.meta?.toString() ?? "",
        helmet.link?.toString() ?? "",
        helmet.script?.toString() ?? "",
      ].join("\n")
    : "";

  return { html, headTags };
}
