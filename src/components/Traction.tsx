import Link from "next/link";

const supplyProof = [
  {
    value: "96 ha",
    label: "Managed Groves",
    context: "Cultivated bamboo farmland in Ogun State supplying raw poles and milled feedstock directly",
  },
  {
    value: "35,000+",
    label: "Mature Culms",
    context: "Actively harvested and seasoned for structural poles, joinery, and finished goods",
  },
  {
    value: "16,000 m/day",
    label: "Strip Milling Line",
    context: "Consistent precision-cut strips for cabinetry, paneling, and custom fabrication",
  },
  {
    value: "20+ yrs",
    label: "Treated Service Life",
    context: "Borate pressure-treated bamboo built to resist borers, mould, and outdoor weather",
  },
];

const buyerAdvantages = [
  {
    value: "Direct",
    label: "Grown & Milled In-House",
    context: "Every stage from harvest to treatment and finishing happens under our own quality control",
  },
  {
    value: "Custom",
    label: "Standard or Made to Spec",
    context: "Order standard dimensions or share architectural drawings for bespoke runs and finishes",
  },
  {
    value: "EUDR",
    label: "Export & ESG Ready",
    context: "100% bamboo falls outside EUDR timber scope, backed by farm-level traceability records",
  },
];

export default function Traction() {
  return (
    <section className="py-20 bg-bamboo-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
            From Our Groves to Your Project.{" "}
            <span className="text-bamboo-300">Ready at Scale.</span>
          </h2>
          <p className="text-base md:text-lg text-bamboo-100 leading-relaxed">
            Whether you are furnishing a home, fitting out a commercial space, or sourcing
            milled bamboo in bulk, our farm and processing line back every order.
          </p>
        </div>

        {/* Capacity & Reliability */}
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-bamboo-200 mb-5">
            Supply &amp; Production
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {supplyProof.map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-bamboo-800 border border-bamboo-700"
              >
                <p className="text-3xl md:text-4xl font-black text-white mb-2 leading-none">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-bamboo-200 mb-2">
                  {stat.label}
                </p>
                <p className="text-xs text-bamboo-100 leading-relaxed">
                  {stat.context}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-bamboo-700 mb-10" />

        {/* Why Buyers Choose Bamboostic */}
        <div className="mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-earth-300 mb-5">
            Why Buyers Choose Bamboostic
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {buyerAdvantages.map((item) => (
              <div
                key={item.label}
                className="p-6 rounded-2xl bg-bamboo-800 border border-bamboo-700"
              >
                <p className="text-2xl md:text-3xl font-black text-earth-300 mb-2 leading-none">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-earth-200 mb-2">
                  {item.label}
                </p>
                <p className="text-xs text-bamboo-100 leading-relaxed">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-bamboo-900 font-semibold rounded-full hover:bg-bamboo-50 transition-colors text-sm"
          >
            Browse Products
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-bamboo-400 text-white font-semibold rounded-full hover:bg-bamboo-800 transition-colors text-sm"
          >
            Request a Quote
          </Link>
          <Link
            href="/about#invest"
            className="text-sm font-medium text-bamboo-200 hover:text-white underline underline-offset-4 transition-colors ml-auto"
          >
            Interested in partnering or investing?
          </Link>
        </div>
      </div>
    </section>
  );
}
