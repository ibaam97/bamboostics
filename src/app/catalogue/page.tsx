import type { Metadata } from "next";
import CatalogueProducts from "@/components/CatalogueProducts";
import { getAllProducts } from "@/data/products";
import { getProductCategory, productCategories } from "@/data/products/categories";

export const metadata: Metadata = {
  title: "Products | BambooStic",
  description:
    "Browse BambooStic's architectural bamboo goods, homeware, and precision-milled materials. Available in standard specifications, with custom dimensions and finishes on request.",
};

const products = getAllProducts().map((product) => ({
  ...product,
  category: getProductCategory(product.slug),
}));

export default function CataloguePage() {
  return (
    <>
      {/* Compact Header */}
      <section className="pt-28 pb-8 bg-linear-to-b from-bamboo-50 to-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-bold text-bamboo-900 mb-3 leading-tight">
              Bamboo Products &amp; Materials
            </h1>
            <p className="text-base md:text-lg text-bamboo-600 leading-relaxed">
              Architectural bamboo goods, homeware, and precision-milled materials, available in
              standard specifications, with custom dimensions and finishes on request.
            </p>
          </div>
        </div>
      </section>

      {/* Product grid + Category sidebar */}
      <section className="pt-8 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <CatalogueProducts
            products={products}
            categories={productCategories.map((category) => category.name)}
          />
        </div>
      </section>
    </>
  );
}
