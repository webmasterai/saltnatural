"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ProductItem } from "@/lib/data";

interface InquiryFormProps {
  initialProduct?: string;
  products: ProductItem[];
}

const ORDER_VOLUMES = [
  "Sample / Trial Order",
  "20 ft Container (FCL)",
  "40 ft Container (FCL)",
  "Private Label / OEM Program",
  "Custom Bulk Requirement",
];

export function InquiryForm({ initialProduct = "", products }: InquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [destination, setDestination] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [volume, setVolume] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your full name, business email, and inquiry details.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/cms/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          destination,
          product,
          volume,
          message,
        }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Could not submit inquiry.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="border border-emerald-200 border-t-4 border-t-emerald-600 bg-white p-8 text-center shadow-xs sm:p-10"
        role="status"
        aria-live="polite"
      >
        <CheckCircle2
          className="mx-auto h-11 w-11 text-emerald-700"
          aria-hidden="true"
        />
        <h2 className="mt-4 font-serif text-2xl font-bold text-[#2B2B2B]">
          Export Inquiry Submitted
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#777777]">
          Thank you, <span className="font-semibold text-[#2B2B2B]">{name}</span>.
          Your export inquiry has been received by our team.
        </p>
        <div className="mt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setCompany("");
              setDestination("");
              setProduct("");
              setVolume("");
              setMessage("");
            }}
          >
            Send Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 border border-neutral-200 border-t-4 border-t-[#EF5B3F] bg-white p-6 shadow-xs sm:p-10"
    >
      <div className="border-b border-neutral-200 pb-4">
        <p className="text-xs font-bold tracking-[0.14em] text-[#B5653A] uppercase">
          Quotation Request
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-[#2B2B2B]">
          Send Us Your Export Requirements
        </h2>
      </div>

      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
          >
            Full Name <span className="text-[#EF5B3F]">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#2B2B2B]"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
          >
            Business Email <span className="text-[#EF5B3F]">*</span>
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#2B2B2B]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-company"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
          >
            Company Name
          </label>
          <input
            id="inquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or brand name"
            className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#2B2B2B]"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-destination"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
          >
            Country / Destination Port
          </label>
          <input
            id="inquiry-destination"
            name="destination"
            type="text"
            autoComplete="country-name"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g., Rotterdam, Jebel Ali, New York"
            className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#2B2B2B]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-product"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
          >
            Product Interest
          </label>
          <select
            id="inquiry-product"
            name="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#2B2B2B]"
          >
            <option value="">Select a product line</option>
            {products.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="inquiry-volume"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
          >
            Estimated Order Volume
          </label>
          <select
            id="inquiry-volume"
            name="volume"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#2B2B2B]"
          >
            <option value="">Select order volume</option>
            {ORDER_VOLUMES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="inquiry-message"
          className="mb-1.5 block text-xs font-bold tracking-wider text-[#2B2B2B] uppercase"
        >
          Grade, Packaging &amp; Quantity Details{" "}
          <span className="text-[#EF5B3F]">*</span>
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Specify mesh size or lamp weight, packaging preference (25 kg bags, 1 MT totes, retail pouches), and target incoterms (FOB / CIF)."
          className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-[#2B2B2B]"
        />
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Export Inquiry"}
      </Button>
    </form>
  );
}
