import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { ENQUIRY_ENDPOINT, CONTACT } from "@/lib/site";
import { getAttribution } from "@/lib/attribution";
import { leadFormFor, trackLead } from "@/lib/analytics";

interface EnquiryFormProps {
  /** Carries the system context for enquiries from a system page. */
  defaultSystem?: string;
  /** Carries the city for enquiries from a city page; becomes the lead's city in the CRM. */
  city?: string;
  /** Extra lines sent with the enquiry (e.g. a calculator's inputs and results). They are
   *  appended to the message because the lead email already shows the message in full. */
  context?: string;
  /** Lead-in shown above the submit button when context is attached. */
  contextNote?: string;
  /** false: the free-text box may be left empty (the quotation request already holds the details). */
  messageRequired?: boolean;
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  /** Never fall back to drafting an email: the context may only be sent to Fenza (quotation request).
   *  Without an endpoint (local dev) the form shows its error message instead. */
  sendOnly?: boolean;
  className?: string;
}

type Status = "idle" | "sending" | "sent" | "drafted" | "error";

const field =
  // text-base (16px) on phones stops iOS Safari auto-zooming the page on focus;
  // it steps back down to 14px from sm: up where that zoom never applies.
  "w-full rounded-md border border-ink/15 bg-white px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";
const labelCls =
  "mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-wide2 text-muted";

export default function EnquiryForm({
  defaultSystem = "",
  city,
  context,
  contextNote,
  messageRequired = true,
  messageLabel = "Your requirements",
  messagePlaceholder = "Tell us what you need for your project.",
  submitLabel = "Send enquiry",
  sendOnly = false,
  className,
}: EnquiryFormProps) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot — bots fill hidden fields; humans never see this.
    if ((fd.get("company_website") as string)?.length) {
      setStatus("sent");
      form.reset();
      return;
    }

    const data = {
      intent: "enquiry",
      name: fd.get("name"),
      email: fd.get("email"),
      phone: fd.get("phone"),
      system: defaultSystem || undefined,
      city,
      message: context
        ? [String(fd.get("message") ?? "").trim(), context].filter(Boolean).join("\n\n")
        : fd.get("message"),
      submittedAt: new Date().toISOString(),
      page: typeof window !== "undefined" ? window.location.pathname : "",
      ...getAttribution(),
    };

    setStatus("sending");
    try {
      if (ENQUIRY_ENDPOINT) {
        const res = await fetch(ENQUIRY_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        setStatus("sent");
        trackLead(leadFormFor(window.location.pathname));
        form.reset();
      } else if (sendOnly) {
        throw new Error("No enquiry endpoint here (local build)");
      } else {
        // Graceful fallback until the enquiry webhook is wired (PRD §9).
        // Draft a prefilled email in the visitor's own mail client — a real,
        // working path that makes no claim about our own inbox status.
        const subject = defaultSystem
          ? `Facade enquiry — ${defaultSystem}`
          : "Facade enquiry";
        const body = [
          `Name: ${data.name ?? ""}`,
          `Email: ${data.email ?? ""}`,
          `Phone: ${data.phone ?? ""}`,
          ...(defaultSystem ? [`System of interest: ${defaultSystem}`] : []),
          "",
          `Requirements: ${data.message ?? ""}`,
        ].join("\n");
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
        setStatus("drafted");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        className={clsx(
          "rounded-xl border border-gold/40 bg-cream/95 p-8 text-ink",
          className
        )}
      >
        <h3 className="font-display text-2xl">Thank you — enquiry received.</h3>
        <p className="mt-3 text-sm text-muted">
          We will review your requirements and get in touch.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-outline-ink mt-6 !py-2.5 !text-[0.72rem]"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={clsx("grid gap-4", className)}
    >
      {/* Honeypot */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <label className={labelCls} htmlFor="name">Name</label>
        <input id="name" name="name" required className={field} autoComplete="name" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="email">
            Email
          </label>
          <input id="email" name="email" type="email" required className={field} autoComplete="email" />
        </div>
        <div>
          <label className={labelCls} htmlFor="phone">
            Phone
          </label>
          <input id="phone" name="phone" type="tel" className={field} autoComplete="tel" />
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="message">
          {messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          required={messageRequired}
          rows={4}
          className={clsx(field, "resize-y")}
          placeholder={messagePlaceholder}
        />
      </div>

      {context && contextNote && (
        <p className="text-xs leading-relaxed text-muted">{contextNote}</p>
      )}

      {status === "error" && (
        <p className="text-sm text-red-700">
          Something went wrong sending your enquiry. Please try again, or reach
          us directly using the details on this page.
        </p>
      )}
      {status === "drafted" && (
        <p className="text-sm text-ink/70">
          Your email client is opening with the enquiry ready to send.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-gold mt-2 w-full disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : submitLabel}
      </button>

      <p className="text-xs leading-relaxed text-muted/80">
        We use your details only to respond to this enquiry.
      </p>
    </form>
  );
}
