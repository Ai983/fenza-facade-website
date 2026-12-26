import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import { preloadJournal } from "./pages/JournalRoute";
import { preloadLocation } from "./pages/LocationRoute";
import { preloadCalculator } from "./pages/CalculatorRoute";
import { preloadRfq } from "./pages/RfqRoute";
import { preloadFaq } from "./pages/FaqRoute";
import { captureAttribution } from "./lib/attribution";
import "./index.css";

captureAttribution();

const tree = (
  <HelmetProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </HelmetProvider>
);

const root = document.getElementById("root")!;

async function start() {
  if (import.meta.env.PROD) {
    // Landing on a Journal URL: load its chunk first so the first client render matches the
    // prerendered HTML. Other pages never download the Journal.
    if (window.location.pathname.startsWith("/journal")) {
      await preloadJournal().catch(() => undefined);
    }
    // Same for a city page (/locations/<city>); the /locations index is in the main script.
    if (window.location.pathname.startsWith("/locations/")) {
      await preloadLocation().catch(() => undefined);
    }
    // And a calculator (/calculators/<tool>); the /calculators hub is in the main script.
    if (window.location.pathname.startsWith("/calculators/")) {
      await preloadCalculator().catch(() => undefined);
    }
    // And the facade quotation request.
    if (window.location.pathname === "/facade-quotation") {
      await preloadRfq().catch(() => undefined);
    }
    // And the FAQ hub.
    if (window.location.pathname === "/faq") {
      await preloadFaq().catch(() => undefined);
    }
    hydrateRoot(root, tree);
  } else {
    createRoot(root).render(tree);
  }
}

start();
