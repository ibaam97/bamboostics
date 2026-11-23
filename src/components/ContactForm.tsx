"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useEnquiryCart, type EnquiryItem } from "@/components/EnquiryCartContext";

const enquiryTypes = [
  {
    value: "",
    label: "Select enquiry type",
  },
  {
    value: "order",
    label: "Product Order / Quote",
  },
  {
    value: "supply",
    label: "Bulk Supply & Procurement",
  },
  {
    value: "export",
    label: "Export & International Trade",
  },
  {
    value: "investment",
    label: "Partnership & Investment",
  },
  {
    value: "visit",
    label: "Farm / Facility Visit",
  },
  {
    value: "general",
    label: "General Enquiry",
  },
];

function buildDraftFromItems(items: EnquiryItem[], fallbackProduct: string | null): string {
  if (items.length > 0) {
    const lines = items.map((item) =>
      item.status === "upcoming"
        ? `- ${item.name} (Upcoming release)`
        : `- ${item.name}`
    );
    return `Hi Bamboostic team,\n\nI am interested in the following products:\n${lines.join("\n")}\n\nPlease share availability, pricing, and delivery details.`;
  }
  if (fallbackProduct) {
    return `Hi Bamboostic team,\n\nI am interested in:\n- ${fallbackProduct}\n\nPlease share availability, pricing, and delivery details.`;
  }
  return "";
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product");
  const typeParam = searchParams.get("type");
  const { items, openDrawer } = useEnquiryCart();

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState(() => {
    if (typeParam && enquiryTypes.some((t) => t.value === typeParam)) {
      return typeParam;
    }
    return productParam ? "order" : "";
  });
  const [message, setMessage] = useState(() =>
    buildDraftFromItems([], productParam)
  );
  const [hasEditedMessage, setHasEditedMessage] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sync cart items into the draft until the user manually edits the textarea
  useEffect(() => {
    if (items.length > 0) {
      if (!enquiryType) {
        setEnquiryType("order");
      }
      if (!hasEditedMessage) {
        setMessage(buildDraftFromItems(items, productParam));
      }
    } else if (!hasEditedMessage && !productParam && message === "") {
      setMessage("");
    }
  }, [items, productParam, hasEditedMessage, enquiryType, message]);

  const handleRefreshDraft = () => {
    setMessage(buildDraftFromItems(items, productParam));
    setHasEditedMessage(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Bamboostic Enquiry${name ? ` from ${name}` : ""}`
    );
    const bodyLines = [
      `Name: ${name}`,
      company ? `Company: ${company}` : null,
      `Email: ${email}`,
      enquiryType
        ? `Enquiry Type: ${enquiryTypes.find((t) => t.value === enquiryType)?.label ?? enquiryType}`
        : null,
      "",
      message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const mailtoUrl = `mailto:info@nabattansprings.com?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoUrl;
    setSubmitted(true);
  };

  return (
    <div className="bg-cream rounded-3xl p-8 md:p-10 border border-bamboo-100">
      {items.length > 0 && (
        <div className="mb-6 rounded-2xl border border-bamboo-200 bg-white p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <p className="text-xs font-bold uppercase tracking-wider text-bamboo-700">
              Selected Products ({items.length})
            </p>
            <div className="flex items-center gap-3">
              {hasEditedMessage && (
                <button
                  type="button"
                  onClick={handleRefreshDraft}
                  className="text-xs font-medium text-bamboo-600 hover:text-bamboo-900 underline underline-offset-2"
                >
                  Refresh draft
                </button>
              )}
              <button
                type="button"
                onClick={openDrawer}
                className="text-xs font-semibold text-bamboo-600 hover:text-bamboo-900 underline underline-offset-2"
              >
                Edit List
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {items.map((item) => (
              <span
                key={item.slug}
                className="inline-flex items-center gap-1 rounded-full bg-bamboo-50 border border-bamboo-200 px-2.5 py-1 text-xs font-medium text-bamboo-800"
              >
                {item.name}
                {item.status === "upcoming" && (
                  <span className="text-bamboo-500">(Upcoming)</span>
                )}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-bamboo-500">
            No quantities needed. Edit the drafted message below before sending.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-bamboo-800 mb-2"
            >
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-bamboo-200 bg-white text-bamboo-900 placeholder-bamboo-400 focus:outline-none focus:ring-2 focus:ring-bamboo-500 focus:border-transparent transition-all"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="company"
              className="block text-sm font-medium text-bamboo-800 mb-2"
            >
              Company / Organisation
            </label>
            <input
              type="text"
              id="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-bamboo-200 bg-white text-bamboo-900 placeholder-bamboo-400 focus:outline-none focus:ring-2 focus:ring-bamboo-500 focus:border-transparent transition-all"
              placeholder="Optional"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-bamboo-800 mb-2"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-bamboo-200 bg-white text-bamboo-900 placeholder-bamboo-400 focus:outline-none focus:ring-2 focus:ring-bamboo-500 focus:border-transparent transition-all"
            placeholder="you@company.com"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry"
            className="block text-sm font-medium text-bamboo-800 mb-2"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-bamboo-200 bg-white text-bamboo-900 focus:outline-none focus:ring-2 focus:ring-bamboo-500 focus:border-transparent transition-all"
          >
            {enquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-bamboo-800 mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={6}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setHasEditedMessage(true);
            }}
            className="w-full px-4 py-3 rounded-xl border border-bamboo-200 bg-white text-bamboo-900 placeholder-bamboo-400 focus:outline-none focus:ring-2 focus:ring-bamboo-500 focus:border-transparent transition-all"
            placeholder="Tell us which products, sizes, or project specs you need…"
          />
        </div>

        <button
          type="submit"
          className="w-full px-8 py-4 bg-bamboo-700 text-white font-semibold rounded-xl hover:bg-bamboo-800 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Send Enquiry Email
        </button>

        {submitted && (
          <div
            role="status"
            className="rounded-xl border border-bamboo-200 bg-bamboo-50 p-4 text-xs text-bamboo-800 leading-relaxed"
          >
            Your enquiry has been prepared in your email app addressed to{" "}
            <span className="font-semibold">info@nabattansprings.com</span>. Hit send there to
            deliver it, and our team will reply within two business days.
          </div>
        )}

        <p className="text-xs text-bamboo-400 text-center">
          Narbattan Springs Ltd · Bamboostic · Lagos, Nigeria
        </p>
      </form>
    </div>
  );
}
