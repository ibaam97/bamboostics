import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex items-center overflow-hidden pt-28 pb-12 md:pt-32 md:pb-14">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-bamboo-50 via-cream to-sage" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232e6e23' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative w-full max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Content */}
          <div className="relative z-10 lg:col-span-8">
            <h1 className="text-3xl md:text-4xl font-bold text-bamboo-900 leading-[1.15] tracking-tight mb-5">
              Timber Is{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-bamboo-600">Getting Scarcer.</span>
                <span className="absolute bottom-1 left-0 right-0 h-2.5 bg-bamboo-200/60 -z-0 rounded" />
              </span>
              <br />
              We Grow the Alternative.
            </h1>

            <p className="text-base md:text-lg text-bamboo-800 leading-relaxed mb-8 max-w-2xl">
              Bamboostic grows and crafts durable bamboo doors, furniture, screening, and
              precision-milled materials in Nigeria, ready in standard sizes or built to your
              project specs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/catalogue"
                className="inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold text-white bg-bamboo-700 rounded-full hover:bg-bamboo-800 transition-all duration-300 shadow-lg shadow-bamboo-700/25 hover:shadow-xl hover:shadow-bamboo-700/25 hover:-translate-y-0.5"
              >
                Explore Our Products
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold text-bamboo-800 bg-white rounded-full hover:bg-bamboo-50 transition-all duration-300 border border-bamboo-200 hover:-translate-y-0.5"
              >
                Request a Quote
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-10 max-w-2xl">
              {[
                { value: "105 ha", label: "Farmland" },
                { value: "16,000 m/day", label: "Milling Capacity" },
                { value: "20+ yrs", label: "Treated Durability" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-lg sm:text-2xl md:text-3xl font-bold text-bamboo-700 whitespace-nowrap">{stat.value}</div>
                  <div className="text-xs sm:text-sm font-medium text-bamboo-700 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Animated Bamboo Stalks (subtle right-edge watermark on mobile, side column on desktop) */}
          <div className="pointer-events-none absolute right-0 top-12 bottom-0 w-44 sm:w-60 opacity-[0.08] lg:pointer-events-auto lg:static lg:col-span-4 lg:w-auto lg:h-[400px] lg:opacity-[0.18]">
            <svg viewBox="0 0 400 700" fill="none" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
              <defs>
                <style>{`
                  @keyframes growDown {
                    from { stroke-dashoffset: 700; }
                    to   { stroke-dashoffset: 0; }
                  }
                  @keyframes fadeLeaf {
                    0%   { opacity: 0; transform: scale(0.4) rotate(-12deg); }
                    70%  { opacity: 0; transform: scale(0.4) rotate(-12deg); }
                    100% { opacity: 0.45; transform: scale(1) rotate(0deg); }
                  }
                  @keyframes nodeGlow {
                    0%   { opacity: 0; }
                    50%  { opacity: 0.7; }
                    100% { opacity: 0.45; }
                  }
                  .stalk1 { stroke-dasharray: 700; animation: growDown 2.2s ease-out forwards; }
                  .stalk2 { stroke-dasharray: 700; animation: growDown 1.9s ease-out 0.3s forwards; stroke-dashoffset: 700; }
                  .stalk3 { stroke-dasharray: 700; animation: growDown 2.5s ease-out 0.6s forwards; stroke-dashoffset: 700; }
                  .node    { animation: nodeGlow 1.8s ease-out forwards; }
                  .node-d1 { animation-delay: 1.0s; }
                  .node-d2 { animation-delay: 1.4s; }
                  .node-d3 { animation-delay: 1.8s; }
                  .node-d4 { animation-delay: 2.2s; }
                  .leaf    { transform-origin: center; animation: fadeLeaf 3s ease-out forwards; }
                  .leaf-d1 { animation-delay: 2.0s; }
                  .leaf-d2 { animation-delay: 2.3s; }
                  .leaf-d3 { animation-delay: 2.6s; }
                  .leaf-d4 { animation-delay: 2.9s; }
                `}</style>
              </defs>

              {/* Vertical bamboo stalks */}
              <line className="stalk1" x1="100" y1="0" x2="100" y2="700" stroke="#2e6e23" strokeWidth="10" strokeLinecap="round" />
              <line className="stalk2" x1="200" y1="0" x2="200" y2="700" stroke="#2e6e23" strokeWidth="14" strokeLinecap="round" />
              <line className="stalk3" x1="300" y1="0" x2="300" y2="700" stroke="#2e6e23" strokeWidth="8" strokeLinecap="round" />

              {/* Node rings on stalks */}
              {[
                { cx: 100, cy: 140, rx: 16, ry: 4, cls: "node-d1" },
                { cx: 200, cy: 260, rx: 20, ry: 5, cls: "node-d2" },
                { cx: 100, cy: 390, rx: 16, ry: 4, cls: "node-d3" },
                { cx: 300, cy: 500, rx: 14, ry: 4, cls: "node-d3" },
                { cx: 200, cy: 610, rx: 20, ry: 5, cls: "node-d4" },
              ].map((n, i) => (
                <ellipse key={i} className={`node ${n.cls}`} cx={n.cx} cy={n.cy} rx={n.rx} ry={n.ry} fill="#2e6e23" opacity="0" />
              ))}

              {/* Leaves */}
              <path className="leaf leaf-d1" d="M200 160 Q235 130 275 160 Q235 145 200 160Z" fill="#3d8b2f" opacity="0" />
              <path className="leaf leaf-d2" d="M200 160 Q165 130 125 155 Q165 145 200 160Z" fill="#3d8b2f" opacity="0" />
              <path className="leaf leaf-d3" d="M100 390 Q135 360 170 385 Q135 375 100 390Z" fill="#3d8b2f" opacity="0" />
              <path className="leaf leaf-d4" d="M300 500 Q265 470 230 495 Q265 485 300 500Z" fill="#3d8b2f" opacity="0" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
