import type { Metadata } from "next";
import Link from "next/link";
import ProductGallery from "@/components/ProductGallery";
import AddToEnquiryButton from "@/components/AddToEnquiryButton";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getProductBySlug,
} from "@/data/products";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found | BambooStic" };
  }
  return {
    title: `${product.name} | BambooStic`,
    description: product.metaDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const galleryImages = (product.galleryImages ?? []).filter((image) => image.src !== product.image);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: [product.image],
    category: "Bamboo & timber products",
    brand: {
      "@type": "Brand",
      name: "BambooStic",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pt-28 pb-20 bg-cream">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-bamboo-500" aria-label="Breadcrumb">
            <Link href="/catalogue" className="hover:text-bamboo-700 transition-colors">
              Products
            </Link>
            <span className="mx-2 text-bamboo-300">/</span>
            <span className="text-bamboo-700">{product.name}</span>
          </nav>

          {/* Name + tagline */}
          <header className="mb-8">
            <div className="mb-3">
              <span
                className={`inline-block rounded-full px-3.5 py-1 text-xs font-semibold ${
                  product.status === "available"
                    ? "bg-bamboo-700 text-white"
                    : "bg-bamboo-100 text-bamboo-700 border border-bamboo-200"
                }`}
              >
                {product.status === "available" ? "Available to Order" : "Upcoming Release"}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-bamboo-900 mb-3 leading-tight">
              {product.name}
            </h1>
            <p className="text-xl text-bamboo-500 font-medium">{product.tagline}</p>
          </header>

          <ProductGallery
            name={product.name}
            image={product.image}
            imageAlt={product.imageAlt}
            imageFit={product.imageFit}
            galleryImages={galleryImages}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Full description */}
            <div className="lg:col-span-2 space-y-5">
              {product.fullDescription.map((paragraph, index) => (
                <p key={index} className="text-lg text-bamboo-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Key features */}
            <aside className="lg:col-span-1">
              <div className="rounded-3xl bg-white border border-bamboo-100 p-6 lg:sticky lg:top-28">
                <h2 className="text-xs font-bold uppercase tracking-widest text-bamboo-500 mb-4">
                  Key Features
                </h2>
                <ul className="space-y-3">
                  {product.keyFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-bamboo-700">
                      <svg
                        className="w-4 h-4 mt-0.5 text-bamboo-400 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Ideal for */}
          <div className="mt-12 rounded-3xl bg-sage border border-bamboo-100 p-6 md:p-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-bamboo-600 mb-2">
              Ideal For
            </h2>
            <p className="text-lg text-bamboo-800 leading-relaxed">{product.idealFor}</p>
          </div>

          {/* Sizes table (only where present) */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-bamboo-900 mb-6">
                Available Sizes &amp; Applications
              </h2>
              <div className="overflow-x-auto rounded-3xl border border-bamboo-100">
                <table className="w-full min-w-140 border-collapse text-left">
                  <thead>
                    <tr className="bg-bamboo-500 text-white">
                      <th scope="col" className="px-5 py-4 text-sm font-semibold whitespace-nowrap">
                        Size
                      </th>
                      <th scope="col" className="px-5 py-4 text-sm font-semibold whitespace-nowrap">
                        Grade
                      </th>
                      <th scope="col" className="px-5 py-4 text-sm font-semibold">
                        Typical Applications
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.sizes.map((size, index) => (
                      <tr
                        key={size.size}
                        className={index % 2 === 0 ? "bg-white" : "bg-cream"}
                      >
                        <td className="px-5 py-4 text-sm font-bold text-bamboo-900 whitespace-nowrap">
                          {size.size}
                        </td>
                        <td className="px-5 py-4 text-sm text-bamboo-600 whitespace-nowrap">
                          {size.grade}
                        </td>
                        <td className="px-5 py-4 text-sm text-bamboo-700">{size.applications}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Call to action */}
          <div className="mt-16 rounded-3xl bg-linear-to-br from-bamboo-500 to-bamboo-700 p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              {product.status === "available" ? `Order ${product.name}` : `Enquire About ${product.name}`}
            </h2>
            <p className="text-bamboo-50 max-w-xl mx-auto mb-8">
              {product.status === "available"
                ? "In stock in standard sizes, with custom dimensions and finishes available for larger projects. Add it to your enquiry list with no quantity needed."
                : "Scheduled for an upcoming release. Add it to your enquiry list with no quantity needed and we'll share availability timelines and pricing."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <AddToEnquiryButton
                variant="full"
                item={{
                  slug: product.slug,
                  name: product.name,
                  category: product.category,
                  status: product.status,
                  image: product.image,
                }}
              />
              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}&type=order`}
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/60 text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
              >
                Go to Contact Form
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
