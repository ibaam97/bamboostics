import type { Metadata } from "next";
import Link from "next/link";
import Team from "@/components/Team";
import Sustainability from "@/components/Sustainability";
import InvestPartner from "@/components/InvestPartner";
import BrandLogo from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "About | Bamboostic",
  description: "Bamboostic is the consumer brand of Narbattan Springs Ltd, a Nigerian bamboo cultivation and processing company operating across Lagos, Abeokuta, Ago-Owu, and Ijebu.",
};

const timeline = [
  {
    year: "2022",
    title: "R&D Begins",
    description: "Narbattan Springs Ltd begins intensive R&D and cultivation trials, exploring bamboo as a vertically integrated industrial crop with real commercial potential for Nigeria and export markets.",
  },
  {
    year: "2025 (Q1)",
    title: "First Farm Sites Established",
    description: "Bamboo cultivation is established at sites in Abeokuta and Ogun State. Processing trials are underway to confirm commercial-grade output quality.",
  },
  {
    year: "Aug 2025",
    title: "96 Hectares Secured",
    description: "Bamboostic secures a total of 96 hectares of land for bamboo cultivation, supporting the development of its integrated growing and processing model.",
  },
  {
    year: "2026",
    title: "Full Commercial Operations Launch",
    description: "With approximately one million metres of bamboo strip ready for processing and strip capacity of 16,000m per day, Bamboostic enters full commercial operation. Independently valued at ₦600–650 million.",
  },
];

const problems = [
  {
    stat: "10B",
    label: "Net trees lost globally every year",
    description:
      "Roughly 15 billion trees are lost globally each year while around 5 billion regrow or are planted. This net loss of ~10 billion trees annually underscores the need for fast-growing, no-replanting-required bamboo.",
  },
  {
    stat: "<6%",
    label: "Nigeria's effective natural forest cover",
    description:
      "Nigeria originally gazetted ~10% of its land area as forest reserves, yet effective productive forest cover had already fallen below 6% by the late 1990s, and primary natural forests remain heavily depleted today. Bamboo cultivation offers a renewable alternative without clearing forests.",
  },
  {
    stat: "EUDR",
    label: "EU Deforestation Regulation (Dec 2026)",
    description:
      "Taking effect from 30 December 2026 for large and medium operators (and June 2027 for smaller businesses), the EUDR restricts timber linked to deforestation. Pure bamboo is a woody grass excluded from the regulation's wood scope, giving EU buyers a deforestation-free alternative.",
  },
];

const audiences = [
  {
    title: "Manufacturers & OEMs",
    description:
      "Consistent strip and board supply at scale, with spec sheets and certificates of analysis. Source the bamboo feedstock your production line needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V9l6 3V9l6 3V5l6 3v13H3Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16h2m3 0h2m3 0h2M7 21v-3m5 3v-3m5 3v-3M15 5V3m3 3V4" />
      </svg>
    ),
  },
  {
    title: "Builders, Developers & Interior Designers",
    description:
      "Treated poles, decking, structural panels, and bamboo finishes for residential, commercial, and interior projects.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V8l7-5 7 5v13M5 8h14M8 11v2m4-2v2m4-2v2m-8 2v2m4-2v2m4-2v2" />
      </svg>
    ),
  },
  {
    title: "International Buyers",
    description:
      "Nigeria-origin bamboo with chain-of-custody traceability, prepared for EU, UK, and US procurement requirements.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 9h17m-17 6h17M12 3a14.5 14.5 0 0 1 0 18m0-18a14.5 14.5 0 0 0 0 18" />
      </svg>
    ),
  },
  {
    title: "Retail & Distribution",
    description:
      "White-label finished goods, including flooring, panels, and accessories, packed and branded for your market.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="m3 7 9-4 9 4-9 4-9-4Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10l9 4 9-4V7M12 11v10m-4-16 9 4" />
      </svg>
    ),
  },
];

const pillars = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
    title: "Vertically Integrated",
    description:
      "From cultivation through treatment, precision processing, and finished products, everything runs under one operation. This integration ensures quality control, full traceability, and maximum value capture at every stage.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Local Materials Production",
    description:
      "Bamboostic cultivates and processes bamboo in Nigeria, building domestic production capability from raw material through finished goods.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.115 5.19l.319 1.913A6 6 0 008.11 10.36L9.75 12l-.387.775c-.217.433-.132.956.21 1.298l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.723-.723a8.7 8.7 0 002.288-4.042 1.087 1.087 0 00-.358-1.099l-1.33-1.108c-.251-.21-.582-.299-.905-.245l-1.17.195a1.125 1.125 0 01-.98-.314l-.295-.295a1.125 1.125 0 010-1.591l.13-.132a1.125 1.125 0 011.3-.21l.603.302a.809.809 0 001.086-1.086L14.25 7.5l1.256-.837a4.5 4.5 0 001.528-1.732l.146-.292M6.115 5.19A9 9 0 1017.18 4.64M6.115 5.19A8.965 8.965 0 0112 3c1.929 0 3.716.607 5.18 1.64" />
      </svg>
    ),
    title: "Export Ready",
    description:
      "Processed bamboo strips and boards are being prepared for international buyers with product specifications, traceability, and export documentation.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    title: "Regenerative Cultivation",
    description:
      "Bamboo regrows from established root systems after harvest and does not require annual replanting, supporting a renewable long-term supply when cultivated responsibly.",
  },
];

const stages = [
  {
    number: "01",
    name: "Untreated Bamboo Poles",
    category: "Raw Output",
    description:
      "Freshly harvested culms from our 96 hectares of cultivation land, matured 3–5 years for optimal fibre density. Delivered whole, straight from the grove.",
    specs: [
      "Diameters: 80–140 mm",
      "Lengths: up to 10 m",
      "Species: Bambusa vulgaris & Dendrocalamus",
      "Seasonal harvest: April – November",
    ],
    uses: "Construction scaffolding · Structural poles · Landscaping & fencing · Nursery stock",
    gradient: "from-bamboo-50 to-bamboo-100",
    accent: "text-bamboo-600",
    border: "border-bamboo-200",
  },
  {
    number: "02",
    name: "Treated Whole Bamboo",
    category: "Processed Poles",
    description:
      "Culms go through our borate pressure-treatment so they resist borers and mould and hold up outdoors for 20+ years.",
    specs: [
      "Borate pressure-treatment",
      "Moisture content < 12%",
      "Kiln-dried or air-dried options",
      "Graded & sorted by diameter class",
    ],
    uses: "Structural construction · Fencing & gates · Pergolas & pavilions · B2B export",
    gradient: "from-bamboo-100 to-bamboo-200",
    accent: "text-bamboo-700",
    border: "border-bamboo-200",
  },
  {
    number: "03",
    name: "Rustic Splits & Slats",
    category: "Split Processing",
    description:
      "Poles quartered and split along the grain into flat, rough-surfaced slats. This is the starting stock for panels and composites, and works well for woven screens and craft supply.",
    specs: [
      "Widths: 20–80 mm",
      "Thicknesses: 5–15 mm",
      "Natural or carbonised finish",
      "Bundled in 50 or 100-piece lots",
    ],
    uses: "Woven screens · Artisan supply · Furniture frames · Export crating",
    gradient: "from-bamboo-100 to-sage",
    accent: "text-bamboo-700",
    border: "border-bamboo-200",
  },
  {
    number: "04",
    name: "Precision-Cut Strips",
    category: "Strip Line",
    description:
      "Machine-planed strips cut to tight tolerances on our 16,000 m/day strip line, scaling to 24,000–30,000 m/day by 2027. The primary feedstock for laminated boards and strand-woven products.",
    specs: [
      "Width: 20 mm | Thickness: 5 mm (standard)",
      "Current capacity: ~16,000 m/day",
      "2027 target: 24,000–30,000 m/day",
      "Moisture content < 8%",
    ],
    uses: "Laminated boards · Strand-woven feedstock · Composite panels · OEM supply",
    gradient: "from-sage to-bamboo-100",
    accent: "text-bamboo-600",
    border: "border-bamboo-200",
  },
  {
    number: "05a",
    name: "Solid Laminated Boards",
    category: "Board Products",
    description:
      "Strips pressed under high pressure into flat, sturdy boards ready for CNC routing or direct use in cabinetry, flooring, and structural panels.",
    specs: [
      "Standard sheets: 2440 × 1220 mm",
      "Thicknesses: 8–40 mm",
      "E0 / low-formaldehyde adhesive",
      "Natural or carbonised finish",
    ],
    uses: "Cabinetry · Work surfaces · Structural panels · Furniture manufacturers",
    gradient: "from-earth-50 to-earth-100",
    accent: "text-earth-700",
    border: "border-earth-200",
  },
  {
    number: "05b",
    name: "Strand-Woven Bamboo",
    category: "High-Density Product",
    description:
      "Strips shredded, resin-impregnated, and compressed at extreme pressure. The result is a dense material with twice the hardness of oak, built for heavy-duty flooring, worktops, and exterior cladding.",
    specs: [
      "Janka hardness: 3,200+ lbf",
      "Density: 1,100–1,250 kg/m³",
      "Available: planks, blocks, and sheets",
      "Natural, carbonised & tiger-stripe",
    ],
    uses: "Premium flooring · Worktops & countertops · Heavy-traffic commercial surfaces",
    gradient: "from-earth-100 to-earth-200",
    accent: "text-earth-700",
    border: "border-earth-200",
  },
  {
    number: "07",
    name: "Finished Products",
    category: "End-Use Goods",
    description:
      "Flooring planks, cladding, decking, and panel systems built to standard specifications or custom orders for developers, contractors, and retail buyers.",
    specs: [
      "Click-lock flooring planks",
      "T&G decking profiles",
      "Custom panel systems",
      "OEM white-label available",
    ],
    uses: "Residential flooring · Commercial fit-out · Façade cladding · Export retail",
    gradient: "from-bamboo-200 to-bamboo-100",
    accent: "text-bamboo-800",
    border: "border-bamboo-300",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-20 bg-linear-to-b from-sage to-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-bamboo-100 text-bamboo-700 rounded-full text-sm font-medium mb-6">
              About Bamboostic
            </span>
            <BrandLogo className="mb-6 w-56 max-w-full border border-bamboo-100 p-2 sm:w-64" />
            <h1 className="text-3xl md:text-4xl font-bold text-bamboo-900 mb-6 leading-tight">
              Nigeria&apos;s Bamboo Pioneer.{" "}
              <span className="text-bamboo-600">Africa&apos;s Next Export Story.</span>
            </h1>
            <p className="text-xl text-bamboo-600 leading-relaxed">
              Bamboostic is the consumer brand of Narbattan Springs Ltd, a vertically integrated
              bamboo cultivation and processing company operating in Lagos, Abeokuta, Ago-Owu and Ijebu, built to
              serve Nigeria&apos;s industrial demand and position Africa in a $79 billion global market.
            </p>
          </div>
        </div>
      </section>

      {/* The Problem We Solve */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-bamboo-100 text-bamboo-700 rounded-full text-sm font-medium mb-4">
              The Problem
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900 mb-6">
              A Timber Challenge and a Local Opportunity.
            </h2>
            <p className="text-lg text-bamboo-600 max-w-2xl mx-auto">
              Deforestation, rising timber prices, and stricter import rules are driving real demand for bamboo, and Nigeria
              sits at the centre of both the problem and the solution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {problems.map((p) => (
              <div
                key={p.label}
                className="p-8 rounded-3xl bg-cream border border-bamboo-100 hover:border-bamboo-200 transition-all duration-300 hover:shadow-lg"
              >
                <div className="text-4xl font-bold text-bamboo-600 mb-2">{p.stat}</div>
                <div className="text-sm font-semibold uppercase tracking-wider text-bamboo-500 mb-4">{p.label}</div>
                <p className="text-bamboo-600 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-bamboo-100 text-bamboo-700 rounded-full text-sm font-medium mb-4">
              Who We Serve
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900 mb-6">
              Built for Builders, Makers &amp; Global Buyers.
            </h2>
            <p className="text-lg text-bamboo-600 max-w-2xl mx-auto">
              From raw feedstock for manufacturers to finished architectural goods, every stage of our
              supply chain serves real commercial demand.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((a) => (
              <div
                key={a.title}
                className="p-6 rounded-2xl bg-white border border-bamboo-100"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-bamboo-100 text-bamboo-700 [&>svg]:h-6 [&>svg]:w-6">
                  {a.icon}
                </span>
                <h3 className="text-lg font-bold text-bamboo-900 mb-2">{a.title}</h3>
                <p className="text-sm text-bamboo-600 leading-relaxed">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story / Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-bamboo-100 text-bamboo-700 rounded-full text-sm font-medium mb-4">
              Our Journey
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900">
              From Idea to Industry, Since 2022
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-bamboo-200 -translate-x-1/2" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row items-start gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-bamboo-500 border-4 border-white -translate-x-1/2 z-10" />
                  <div
                    className={`ml-16 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                    }`}
                  >
                    <span className="text-bamboo-500 font-bold text-lg">{item.year}</span>
                    <h3 className="text-xl font-bold text-bamboo-900 mt-1">{item.title}</h3>
                    <p className="text-bamboo-600 mt-2 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-bamboo-100 text-bamboo-700 rounded-full text-sm font-medium mb-4">
              Our Approach
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900 mb-6">
              An Integrated Approach
            </h2>
            <p className="text-lg text-bamboo-600 max-w-2xl mx-auto">
              Cultivation, processing, and product development work together within one business model.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-8 rounded-3xl bg-white border border-bamboo-100 hover:border-bamboo-200 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-14 h-14 rounded-2xl bg-bamboo-100 text-bamboo-600 flex items-center justify-center mb-6">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-bold text-bamboo-900 mb-3">{pillar.title}</h3>
                <p className="text-bamboo-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processing Pipeline */}
      <section id="pipeline" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <span className="inline-block px-4 py-1.5 bg-bamboo-100 text-bamboo-700 rounded-full text-sm font-medium mb-4">
              Processing Pipeline
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900 mb-4">
              Seven Stages. One Source.
            </h2>
            <p className="text-lg text-bamboo-600">
              Our pipeline moves bamboo from raw culm to finished product entirely within
              Nigeria, keeping supply reliable, maintaining quality, and keeping export
              value at every step.
            </p>
          </div>

          <div className="space-y-4">
            {stages.map((stage, index) => (
              <div
                key={stage.number}
                className={`rounded-3xl border ${stage.border} overflow-hidden`}
              >
                <div className={`bg-linear-to-r ${stage.gradient} p-8 md:p-10`}>
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="shrink-0 w-20">
                      <span className="text-5xl font-black text-bamboo-900/10 leading-none block">
                        {stage.number}
                      </span>
                      <span
                        className={`text-xs font-bold uppercase tracking-widest ${stage.accent} mt-1 block`}
                      >
                        {stage.category}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-bamboo-900 mb-3">
                        {stage.name}
                      </h3>
                      <p className="text-bamboo-700 leading-relaxed mb-6">
                        {stage.description}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-bamboo-500 mb-2">
                            Specifications
                          </p>
                          <ul className="space-y-1.5">
                            {stage.specs.map((spec) => (
                              <li
                                key={spec}
                                className="flex items-center gap-2 text-sm text-bamboo-700"
                              >
                                <svg
                                  className="w-4 h-4 text-bamboo-400 shrink-0"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                                {spec}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-bamboo-500 mb-2">
                            Common Uses
                          </p>
                          <p className="text-sm text-bamboo-700 leading-relaxed">
                            {stage.uses}
                          </p>
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-bamboo-600 hover:text-bamboo-800 transition-colors"
                          >
                            Enquire about this stage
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
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {index < stages.length - 1 && (
                  <div className="flex justify-center py-3 bg-white/60">
                    <svg
                      className="w-5 h-5 text-bamboo-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability & ESG */}
      <Sustainability />

      {/* Team */}
      <Team />

      {/* Invest & Partner */}
      <InvestPartner />

      {/* Traction Numbers */}
      <section className="py-24 bg-bamboo-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Bamboostic by the Numbers</h2>
            <p className="text-xl text-bamboo-300 max-w-2xl mx-auto">
              Real traction. Real assets. Real market.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "96 ha", label: "Total Land" },
              { value: "35,000+", label: "Culms Ready to Harvest" },
              { value: "~1M m", label: "Bamboo Strip Ready" },
              { value: "₦600M+", label: "Independent Valuation" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-bamboo-300 mb-2">{stat.value}</div>
                <div className="text-bamboo-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900 mb-4">
            Ready to Partner With Us?
          </h2>
          <p className="text-lg text-bamboo-600 mb-8">
            Whether you&apos;re a manufacturer, procurement buyer, interior designer, developer, or investor,
            we&apos;re open to discussion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-bamboo-700 text-white font-semibold rounded-full hover:bg-bamboo-800 transition-colors shadow-lg shadow-bamboo-700/20"
            >
              Get in Touch
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-bamboo-300 text-bamboo-700 font-semibold rounded-full hover:bg-bamboo-50 transition-colors"
            >
              Explore Our Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
