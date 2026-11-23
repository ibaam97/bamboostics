const steps = [
  {
    step: "01",
    tag: "Browse & Add to List",
    headline: "Pick the Products You Want",
    body: "Explore our available and upcoming items and add anything you like to your enquiry list. No quantities or payment needed.",
  },
  {
    step: "02",
    tag: "Review & Send Enquiry",
    headline: "Send Us Your Pre-Drafted List",
    body: "Open your list to go straight to our contact page with your chosen products already written out. Just add your contact details, edit the message if needed, and hit send.",
  },
  {
    step: "03",
    tag: "Quote & Fulfillment",
    headline: "We Confirm & Deliver",
    body: "Our team replies within two business days with availability, standard pricing or custom options, and delivery timelines.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-sage">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <span className="inline-block px-4 py-1.5 bg-bamboo-100 text-bamboo-700 rounded-full text-sm font-medium mb-4">
            How Ordering Works
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900 mb-4 leading-tight">
            Simple Ordering for Homes, Builders &amp; Bulk Buyers.
          </h2>
          <p className="text-bamboo-600 leading-relaxed">
            Whether you need a few interior pieces or container-scale bamboo feedstock, getting
            your order started takes three straightforward steps.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {steps.map((s) => (
            <div
              key={s.step}
              className="bg-white rounded-3xl p-8 border border-bamboo-100 hover:border-bamboo-200 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="mb-5">
                <div className="text-3xl font-bold text-bamboo-700 mb-1">
                  {s.step}
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-bamboo-500">
                  {s.tag}
                </div>
              </div>
              <h3 className="text-lg font-bold text-bamboo-900 mb-3">
                {s.headline}
              </h3>
              <p className="text-sm text-bamboo-600 leading-relaxed flex-1">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        {/* Helpful buyer note */}
        <div className="bg-bamboo-900 rounded-2xl px-8 py-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-bamboo-800 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-bamboo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-sm text-bamboo-300 leading-relaxed">
            <span className="text-bamboo-100 font-semibold">Need custom dimensions or bulk pricing?</span>{" "}
            Add the products you are interested in to your enquiry list and our team will reply
            within two business days with availability, pricing, and delivery timelines.
          </p>
        </div>
      </div>
    </section>
  );
}
