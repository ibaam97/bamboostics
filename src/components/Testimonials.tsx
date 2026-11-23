const signals = [
  {
    stat: "Dec 2026",
    source: "EU Deforestation Regulation",
    headline: "A New Standard for Responsible Sourcing",
    body: "EUDR enforcement begins on 30 December 2026 for large and medium operators (June 2027 for smaller firms). Pure bamboo is a woody grass excluded from the regulation's wood scope, and Bamboostic is building traceability and land-use documentation into its supply chain to support buyer ESG due diligence.",
  },
  {
    stat: "₦6.5T",
    source: "Nigeria Construction GDP (2024)",
    headline: "A Major Market for Building Materials",
    body: "Nigeria's construction sector contributed ~₦6.5 trillion to GDP in 2024 and continues to expand in nominal terms, underpinned by a housing deficit exceeding 20 million units. Demand for locally sourced, durable materials creates opportunities for bamboo in construction and development.",
  },
  {
    stat: "$120B+",
    source: "Africa Carbon Market (2050 Target)",
    headline: "Carbon Is Becoming a Potential Revenue Line",
    body: "Under the Africa Carbon Markets Initiative (ACMI), Africa aims to scale voluntary carbon market revenue to $6 billion annually by 2030 and over $120 billion by 2050. Bamboo regrows from established root systems after harvest; Bamboostic is exploring whether its cultivation operations can qualify for verified credits as a potential supplementary revenue stream.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-sage">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="inline-block px-4 py-1.5 bg-bamboo-100 text-bamboo-700 rounded-full text-sm font-medium mb-5">
            Market Signals
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900 mb-5 leading-tight">
            The demand is already here.
            <br />
            <span className="text-bamboo-600">Now we are scaling supply to meet it.</span>
          </h2>
          <p className="text-bamboo-600 leading-relaxed">
            Bamboostic is in its commercial launch phase. Here are the forces
            already shaping the market we are
            entering.
          </p>
        </div>

        {/* Signal cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {signals.map((s) => (
            <div
              key={s.stat}
              className="bg-white rounded-3xl p-8 border border-bamboo-100 hover:border-bamboo-200 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="mb-6">
                <div className="text-4xl font-bold text-bamboo-700 mb-1">
                  {s.stat}
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-bamboo-400">
                  {s.source}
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

        {/* Honest footnote */}
        <div className="bg-bamboo-900 rounded-2xl px-8 py-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-bamboo-800 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-bamboo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <p className="text-sm text-bamboo-300 leading-relaxed">
            <span className="text-bamboo-100 font-semibold">A note on transparency:</span>{" "}
            Bamboostic enters commercial operations in 2026. We have no
            fabricated customer reviews. What we have is a working operation,
            96 hectares of land, an independent valuation, and a market
            timing that is difficult to ignore. We would rather earn your
            trust with facts than ask for it with fiction.
          </p>
        </div>
      </div>
    </section>
  );
}
