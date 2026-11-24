import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Bamboostic",
  description:
    "Get in touch with Bamboostic (Narbattan Springs Ltd) for product orders, supply enquiries, export partnerships, investment discussions, and farm visits.",
};

const faqs = [
  {
    q: "What products are available for commercial supply?",
    a: "We supply across seven processing stages, from raw untreated poles and treated whole bamboo through to precision-cut strips, solid laminated boards, strand-woven panels, and finished products. Each stage suits different manufacturing or construction applications. Visit our Products page for full specifications.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "MOQs depend on product stage and form. We work with both individual buyers and B2B procurement teams and are happy to discuss volume requirements and lead times directly. Send us an enquiry and we will respond within two business days.",
  },
  {
    q: "Do you export internationally?",
    a: "Yes. Bamboostic is actively serving export enquiries across Europe, the Middle East, and North America. Pure bamboo is botanically a woody grass excluded from the EU Deforestation Regulation (EUDR) wood scope (taking effect 30 December 2026 for large and medium operators), and we maintain land-use traceability, export documentation, and phytosanitary certification.",
  },
  {
    q: "How can I invest in or partner with Bamboostic?",
    a: "We offer several partnership structures: financing a specific operation, setting up your own farm managed by Narbattan with an offtake agreement, establishing a standalone operation within the Bamboostic supply network, or proposing your own structure. Reach out via the form above and we will arrange a conversation.",
  },
  {
    q: "How does the EUDR affect your bamboo products?",
    a: "Bamboo is a grass, not a tree, and its cultivation does not require forest clearing. Under EU Delegated Regulation (EU) 2026/2102, 100% bamboo products are excluded from the EUDR's regulated wood scope, meaning importers do not face timber due-diligence filing obligations on pure bamboo items. Even so, we maintain land-use and supply-chain records to support buyer ESG due diligence.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero + Form + Details */}
      <section className="pt-28 pb-16 bg-linear-to-b from-bamboo-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-8 lg:gap-x-12 lg:gap-y-6 items-start">
            {/* Intro */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
              <h1 className="text-3xl md:text-4xl font-bold text-bamboo-900 mb-4 leading-tight">
                Let&apos;s Start a Conversation.
              </h1>
              <p className="text-base md:text-lg text-bamboo-600 leading-relaxed">
                Ready to place an order, request custom sizing, or discuss bulk supply and
                partnerships? We&apos;d love to hear from you. We respond to every serious enquiry
                within two business days.
              </p>
            </div>

            {/* Form (directly under intro on mobile, right column on desktop) */}
            <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
              <Suspense
                fallback={
                  <div className="bg-cream rounded-3xl p-8 md:p-10 border border-bamboo-100 text-sm text-bamboo-600">
                    Loading form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Left Column Details: Who reaches out + Locations + Email */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 space-y-5">
              {/* Who should reach out */}
              <div className="bg-sage rounded-2xl p-6 space-y-4">
                <h2 className="font-bold text-bamboo-900">
                  Who reaches out to us
                </h2>
                {[
                  {
                    label: "Homeowners & Interior Buyers",
                    note: "Ordering doors, furniture, screens, and bamboo homeware",
                  },
                  {
                    label: "Manufacturers & OEMs",
                    note: "Seeking raw or semi-processed bamboo inputs",
                  },
                  {
                    label: "Builders, Developers & Interior Designers",
                    note: "Specification-grade bamboo for construction and interior projects",
                  },
                  {
                    label: "International Buyers",
                    note: "Export procurement, traceable deforestation-free supply chains",
                  },
                  {
                    label: "Investors & Partners",
                    note: "Cultivation finance, supply partnerships, and offtake agreements",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-bamboo-200 flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-3 h-3 text-bamboo-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-bamboo-900">
                        {item.label}
                      </p>
                      <p className="text-xs text-bamboo-500">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Locations: 1 row, 2 columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-bamboo-100">
                  <div className="w-9 h-9 rounded-xl bg-bamboo-100 text-bamboo-600 flex items-center justify-center mb-3">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-bamboo-500 mb-1">
                    Lagos Office
                  </h3>
                  <p className="text-sm font-semibold text-bamboo-900">
                    10, Memunat Ayodeji Crescent
                  </p>
                  <p className="text-xs text-bamboo-500 mt-0.5">
                    Oregun, Lagos, Nigeria
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-bamboo-100">
                  <div className="w-9 h-9 rounded-xl bg-bamboo-100 text-bamboo-600 flex items-center justify-center mb-3">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21l1.5-4.5m0 0A9 9 0 1118.75 5.25M3.75 16.5A9 9 0 005.25 18.75m13.5-13.5a9 9 0 010 12.75" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                    </svg>
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-bamboo-500 mb-1">
                    Cultivation Location
                  </h3>
                  <p className="text-sm font-semibold text-bamboo-900">
                    Ijebu, Ogun State
                  </p>
                  <p className="text-xs text-bamboo-500 mt-0.5">
                    105 hectares of farmland, visits by appointment
                  </p>
                </div>
              </div>

              {/* Wide Email Card */}
              <a
                href="mailto:info@nabattansprings.com"
                className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-bamboo-100 hover:border-bamboo-300 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-bamboo-100 text-bamboo-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-widest text-bamboo-500">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-bamboo-900 truncate">
                    info@nabattansprings.com
                  </p>
                  <p className="text-xs text-bamboo-500 mt-0.5">
                    For product orders, supply, export, investment, and general enquiries
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-bamboo-900">
              Common Questions
            </h2>
          </div>

          <div className="space-y-5">
            {faqs.map((faq, i) => (
              <div
                key={faq.q}
                className="p-8 rounded-2xl bg-white border border-bamboo-100 hover:border-bamboo-200 transition-colors"
              >
                <h3 className="text-base font-bold text-bamboo-900 mb-3 flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-bamboo-100 text-bamboo-600 flex items-center justify-center text-xs font-bold">
                    {i + 1}
                  </span>
                  {faq.q}
                </h3>
                <p className="text-bamboo-600 leading-relaxed ml-10">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
