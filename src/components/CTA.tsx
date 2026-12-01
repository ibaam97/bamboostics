import Link from "next/link";

const highlights = [
  { label: "Ready-to-order products", note: "Doors, shelving, screens, homeware, and bamboo materials" },
  { label: "Custom project specs", note: "Tailored sizes, finishes, and architectural joinery" },
  { label: "Bulk & B2B supply", note: "Consistent strips, slats, and treated poles for builders & makers" },
  { label: "Export ready", note: "Traceable, EUDR-exempt Nigerian bamboo with documentation" },
];

export default function CTA() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-bamboo-900 px-8 py-16 md:px-16 md:py-20">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-bamboo-800 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-bamboo-800 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                Ready to Order or Specify{" "}
                <span className="text-bamboo-300">BambooStic?</span>
              </h2>
              <p className="text-base md:text-lg text-bamboo-100 max-w-2xl mx-auto leading-relaxed">
                Browse our available products and raw materials, or send us your project
                requirements for a fast quote.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 bg-bamboo-800 rounded-2xl px-6 py-5"
                >
                  <div className="w-5 h-5 rounded-full bg-bamboo-500 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.label}</p>
                    <p className="text-xs text-bamboo-100 mt-0.5">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/catalogue"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-bamboo-900 bg-white rounded-full hover:bg-bamboo-50 transition-all duration-300 shadow-lg hover:-translate-y-0.5"
              >
                Browse Products
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border-2 border-bamboo-400 rounded-full hover:bg-bamboo-800 transition-all duration-300 hover:-translate-y-0.5"
              >
                Request a Quote
              </Link>
            </div>

            <p className="mt-8 text-center text-sm text-bamboo-100">
              Looking to invest or partner on cultivation and supply?{" "}
              <Link
                href="/about#invest"
                className="font-semibold text-white underline underline-offset-4 hover:text-bamboo-200 transition-colors"
              >
                Explore partnership options
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
