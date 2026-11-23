"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useEnquiryCart } from "@/components/EnquiryCartContext";
import { PRODUCT_IMAGE_WIDTH, PRODUCT_IMAGE_HEIGHT } from "@/data/products";

export default function EnquiryDrawer() {
  const { items, isDrawerOpen, closeDrawer, removeItem, clearItems } = useEnquiryCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Enquiry List"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close enquiry list"
        onClick={closeDrawer}
        className="fixed inset-0 bg-bamboo-900/40 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl border-l border-bamboo-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-bamboo-100 px-6 py-5 bg-white">
          <div>
            <h2 className="text-lg font-bold text-bamboo-900">
              Your Enquiry List ({items.length})
            </h2>
            <p className="text-xs text-bamboo-500 mt-0.5">
              No payment or quantities needed. Pick what you want to ask about.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close drawer"
            className="rounded-lg p-2 text-bamboo-500 hover:bg-bamboo-100 hover:text-bamboo-900 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-bamboo-100 text-bamboo-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-bamboo-900 mb-1">
                Your enquiry list is empty
              </p>
              <p className="text-xs text-bamboo-500 max-w-xs mb-6">
                Browse our available and upcoming bamboo products and add any items you would
                like to enquire about.
              </p>
              <Link
                href="/catalogue"
                onClick={closeDrawer}
                className="inline-flex items-center gap-2 rounded-full bg-bamboo-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-bamboo-800 transition-colors"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.slug}
                  className="flex items-center gap-3.5 rounded-2xl border border-bamboo-100 bg-white p-3"
                >
                  <Link
                    href={`/catalogue/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-bamboo-50"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={PRODUCT_IMAGE_WIDTH}
                      height={PRODUCT_IMAGE_HEIGHT}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/catalogue/${item.slug}`}
                      onClick={closeDrawer}
                      className="block truncate text-sm font-bold text-bamboo-900 hover:text-bamboo-600"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-bamboo-500 truncate">
                      {item.category}
                      {item.status === "upcoming" ? " · Upcoming" : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    aria-label={`Remove ${item.name} from enquiry list`}
                    className="shrink-0 rounded-lg p-1.5 text-bamboo-400 hover:bg-bamboo-50 hover:text-bamboo-700 transition-colors"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-bamboo-100 bg-white px-6 py-5 space-y-3">
            <Link
              href="/contact"
              onClick={closeDrawer}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-bamboo-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-bamboo-800 transition-colors"
            >
              Draft Enquiry Email
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <button
              type="button"
              onClick={clearItems}
              className="w-full rounded-full py-2 text-xs font-medium text-bamboo-500 hover:text-bamboo-800 transition-colors"
            >
              Clear list
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
