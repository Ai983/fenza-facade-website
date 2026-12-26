// Google Analytics events from the app. The Google tag itself (GA4 G-DLEPVZ7X4H via GTM-WHH995KC) is
// loaded in index.html on the live domain only; elsewhere `gtag` just queues into dataLayer.
// Never send personal data here: no names, emails, phone numbers or message text.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type LeadForm = "enquiry" | "quotation_request" | "calculator" | "catalogue";

/** Which form a lead came from, by page. */
export const leadFormFor = (path: string): LeadForm =>
  path === "/facade-quotation"
    ? "quotation_request"
    : path.startsWith("/calculators/")
      ? "calculator"
      : "enquiry";

/** GA4 recommended event `generate_lead`, after a form was really sent (not for the honeypot). */
export function trackLead(form: LeadForm): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "generate_lead", { form_name: form, page_path: window.location.pathname });
}
