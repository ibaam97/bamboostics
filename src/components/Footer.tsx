import Link from "next/link";

const footerLinks = {
  Products: [
    { label: "Processing Pipeline", href: "/about#pipeline" },
    { label: "Raw & Treated Poles", href: "/catalogue" },
    { label: "Strips & Laminated Boards", href: "/catalogue" },
    { label: "Finished Goods", href: "/catalogue" },
  ],
  Company: [
    { label: "About Bamboostic", href: "/about" },
    { label: "Land & Cultivation", href: "/about" },
    { label: "Our Story", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  "Work With Us": [
    { label: "Supply & Procurement", href: "/contact" },
    { label: "Export & Trade", href: "/contact" },
    { label: "Invest / Partner", href: "/about#invest" },
    { label: "FAQ", href: "/contact#faq" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-bamboo-900 text-bamboo-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              aria-label="BambooStic home"
              className="inline-block mb-5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bamboo-300"
            >
              <span className="block text-2xl font-bold tracking-tight text-white">
                Bamboo<span className="text-bamboo-300">stic</span>
              </span>
              <span className="block text-xs font-medium tracking-wide text-bamboo-200 mt-0.5">
                Narbattan Springs Ltd
              </span>
            </Link>
            <p className="text-bamboo-100 leading-relaxed max-w-sm mb-5 text-sm">
              Nigeria&apos;s vertically integrated bamboo company, from 105 hectares of farmland
              to processed supply for homeowners, builders, manufacturers, and international buyers.
            </p>
            <address className="not-italic text-sm text-bamboo-200 leading-relaxed mb-8">
              10, Memunat Ayodeji Crescent<br />
              Oregun, Lagos, Nigeria<br />
              <a
                href="mailto:info@nabattansprings.com"
                className="text-white underline underline-offset-4 decoration-bamboo-400 hover:text-bamboo-200 transition-colors"
              >
                info@nabattansprings.com
              </a>
            </address>
            <div className="flex gap-3">
              {["Instagram", "Twitter", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-bamboo-800 flex items-center justify-center text-bamboo-100 hover:bg-bamboo-700 hover:text-white transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-bamboo-100 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-bamboo-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-bamboo-200">
            &copy; {new Date().getFullYear()} Narbattan Springs Ltd. Bamboostic&trade; is a registered brand.
          </p>
          <div className="flex gap-6 text-sm text-bamboo-200">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
