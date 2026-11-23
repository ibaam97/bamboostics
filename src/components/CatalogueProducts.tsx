"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AddToEnquiryButton from "@/components/AddToEnquiryButton";
import {
  PRODUCT_IMAGE_WIDTH,
  PRODUCT_IMAGE_HEIGHT,
  type Product,
} from "@/data/products";

type CatalogueProduct = Product & { category: string };

const categoryIconPaths: Record<string, string> = {
  "All products": "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z M6 6h1 M17 6h1 M6 17h1 M17 17h1",
  "Doors": "M4 21V3h16v18 M7 21V6h10v15 M10 6v15 M13 6v15 M15 13h.5 M3 21h18",
  "Furniture & Storage": "M5 3v18 M19 3v18 M4 8h16 M4 14h16 M4 20h16 M9 4v4 M12 5v3 M15 10v4 M7 5h2 M17 16v4",
  "Lighting": "M12 2v5 M7 7h10l3 9H4z M8 7l-1 9 M12 7v9 M16 7l1 9 M10 16a2 2 0 0 0 4 0 M5 20l-1 2 M12 20v2 M19 20l1 2",
  "Screens & Fencing": "M3 4v17 M21 4v17 M3 6h18 M3 18h18 M6 6l12 12 M12 6l9 9 M3 9l9 9 M18 6L6 18 M12 6l-9 9 M21 9l-9 9",
  "Panels & Ceilings": "M3 5l9-3 9 3v14l-9 3-9-3z M3 5l9 3 9-3 M12 8v14 M6 6v14 M9 7v14 M15 7v14 M18 6v14",
  "Home Accessories": "M5 10c0-2 14-2 14 0v10c0 2-14 2-14 0z M5 10c0 2 14 2 14 0 M5 16c0 2 14 2 14 0 M9 10L7 3 M12 9V2 M15 10l3-7",
  "Bamboo Materials": "M5 22V4c0-2 4-2 4 0v18 M5 8h4 M5 16h4 M13 22V6c0-2 4-2 4 0v16 M13 11h4 M13 18h4 M9 5c5 0 8-3 12-2-1 4-5 6-8 5",
};

function CategoryIcon({ name }: { name: string }) {
  const path = categoryIconPaths[name];
  if (!path) {
    throw new Error(`Missing catalogue icon for "${name}".`);
  }
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <path d={path} />
    </svg>
  );
}

export default function CatalogueProducts({
  products,
  categories,
}: {
  products: CatalogueProduct[];
  categories: string[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = selectedCategory === null
    ? products
    : products.filter((product) => product.category === selectedCategory);
  const visibleProducts = [...filteredProducts].sort((a, b) => {
    if (a.status === b.status) return 0;
    return a.status === "available" ? -1 : 1;
  });

  const filters = [
    { name: "All products", value: null, count: products.length },
    ...categories.map((category) => ({
      name: category,
      value: category,
      count: products.filter((product) => product.category === category).length,
    })),
  ];

  const handleSelectCategory = (value: string | null) => {
    setSelectedCategory(value);
    setMobileFiltersOpen(false);
  };

  return (
    <div className="lg:flex lg:items-start lg:gap-8">
      {/* Category Sidebar (collapsible on mobile, sticky left column on desktop) */}
      <aside className="mb-6 lg:mb-0 lg:w-64 lg:shrink-0 lg:sticky lg:top-24">
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className="flex w-full items-center justify-between rounded-2xl border border-bamboo-200 bg-bamboo-50/70 px-4 py-3 text-sm font-semibold text-bamboo-800"
          >
            <span className="flex items-center gap-2">
              <CategoryIcon name={selectedCategory ?? "All products"} />
              <span>Category: {selectedCategory ?? "All products"}</span>
            </span>
            <svg
              className={`h-4 w-4 text-bamboo-600 transition-transform ${mobileFiltersOpen ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        <div
          className={`${
            mobileFiltersOpen ? "mt-2 block" : "hidden"
          } rounded-2xl border border-bamboo-100 bg-bamboo-50/60 p-3 lg:block`}
        >
          <p className="px-2 pb-2.5 text-xs font-semibold uppercase tracking-widest text-bamboo-600">
            Category
          </p>
          <div className="flex flex-col gap-1" role="group" aria-label="Filter by product category">
            {filters.map((filter) => {
              const isSelected = selectedCategory === filter.value;
              return (
                <button
                  key={filter.name}
                  type="button"
                  onClick={() => handleSelectCategory(filter.value)}
                  aria-pressed={isSelected}
                  aria-controls="catalogue-products"
                  className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bamboo-600 ${
                    isSelected
                      ? "bg-bamboo-800 text-white shadow-sm"
                      : "text-bamboo-700 hover:bg-white hover:text-bamboo-900"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <CategoryIcon name={filter.name} />
                    <span className="truncate">{filter.name}</span>
                  </span>
                  <span
                    className={`flex h-5 min-w-5 shrink-0 items-center justify-center rounded-md px-1.5 text-xs tabular-nums ${
                      isSelected ? "bg-white/15 text-white" : "bg-bamboo-100 text-bamboo-600"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Product Grid */}
      <div className="min-w-0 flex-1">
        <p className="mb-6 text-sm text-bamboo-600" role="status">
          Showing {visibleProducts.length} {selectedCategory ?? "products"}
        </p>
        <div id="catalogue-products" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {visibleProducts.map((product) => (
            <div
              key={product.slug}
              className="group flex flex-col rounded-3xl overflow-hidden bg-cream border border-bamboo-100 hover:border-bamboo-300 transition-all duration-300 hover:shadow-xl hover:shadow-bamboo-100/50 hover:-translate-y-1"
            >
              <Link href={`/catalogue/${product.slug}`} className="flex flex-col flex-1">
                <div className="relative aspect-3/2 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    width={PRODUCT_IMAGE_WIDTH}
                    height={PRODUCT_IMAGE_HEIGHT}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className={`w-full h-full ${product.imageFit === "contain" ? "object-contain bg-bamboo-50" : "object-cover"} group-hover:scale-105 transition-transform duration-500`}
                  />
                  <span
                    className={`absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold shadow-xs backdrop-blur-xs ${
                      product.status === "available"
                        ? "bg-bamboo-700/90 text-white"
                        : "bg-cream/90 text-bamboo-700 border border-bamboo-200"
                    }`}
                  >
                    {product.status === "available" ? "Available" : "Upcoming"}
                  </span>
                </div>
                <div className="flex flex-col flex-1 p-5 pb-3">
                  <h2 className="text-lg font-bold text-bamboo-900 mb-1">{product.name}</h2>
                  <p className="text-sm font-medium text-bamboo-500 mb-2.5">{product.tagline}</p>
                  <p className="text-bamboo-600 text-sm leading-relaxed flex-1">
                    {product.shortDescription}
                  </p>
                </div>
              </Link>
              <div className="px-5 pb-5 pt-3 border-t border-bamboo-100 flex items-center justify-between gap-2">
                <Link
                  href={`/catalogue/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-bamboo-600 hover:text-bamboo-800 transition-colors"
                >
                  View details
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <AddToEnquiryButton
                  item={{
                    slug: product.slug,
                    name: product.name,
                    category: product.category,
                    status: product.status,
                    image: product.image,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
