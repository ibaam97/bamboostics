"use client";

import { useEnquiryCart, type EnquiryItem } from "@/components/EnquiryCartContext";

interface AddToEnquiryButtonProps {
  item: EnquiryItem;
  variant?: "compact" | "full";
}

export default function AddToEnquiryButton({
  item,
  variant = "compact",
}: AddToEnquiryButtonProps) {
  const { hasItem, toggleItem } = useEnquiryCart();
  const added = hasItem(item.slug);

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggleItem(item)}
        aria-pressed={added}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold transition-all shadow-lg ${
          added
            ? "bg-bamboo-700 text-white hover:bg-bamboo-800"
            : "bg-white text-bamboo-700 hover:bg-bamboo-50"
        }`}
      >
        {added ? (
          <>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Added to Enquiry List
          </>
        ) : (
          <>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add to Enquiry List
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleItem(item)}
      aria-pressed={added}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
        added
          ? "bg-bamboo-700 text-white hover:bg-bamboo-800"
          : "bg-bamboo-100 text-bamboo-700 hover:bg-bamboo-200 hover:text-bamboo-900"
      }`}
    >
      {added ? (
        <>
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Added
        </>
      ) : (
        <>
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add to List
        </>
      )}
    </button>
  );
}
