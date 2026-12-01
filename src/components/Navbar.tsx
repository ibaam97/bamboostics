"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import { useEnquiryCart } from "@/components/EnquiryCartContext";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogue", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { items, openDrawer } = useEnquiryCart();

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-cream/80 backdrop-blur-lg border-b border-bamboo-100">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <BrandLogo className="w-28 border border-bamboo-200 p-1" priority />
            <span className="hidden sm:block text-2xl font-bold text-bamboo-800 tracking-tight">
              Bamboo<span className="text-bamboo-500">Stic</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                    active
                      ? "bg-bamboo-100 font-semibold text-bamboo-900 ring-1 ring-bamboo-300"
                      : "font-medium text-bamboo-700 hover:bg-bamboo-100/70 hover:text-bamboo-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open enquiry list (${items.length} items)`}
              className="ml-3 inline-flex items-center gap-2 rounded-full border border-bamboo-200 bg-white px-4 py-2 text-sm font-semibold text-bamboo-800 hover:bg-bamboo-50 transition-colors"
            >
              <svg className="h-4 w-4 text-bamboo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
              </svg>
              <span>List</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums ${
                  items.length > 0 ? "bg-bamboo-700 text-white" : "bg-bamboo-100 text-bamboo-600"
                }`}
              >
                {items.length}
              </span>
            </button>
            <Link
              href="/contact"
              className="ml-2 px-6 py-2.5 text-sm font-semibold text-white bg-bamboo-700 rounded-full hover:bg-bamboo-800 transition-colors shadow-sm hover:shadow-md"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open enquiry list (${items.length} items)`}
              className="inline-flex items-center gap-1.5 rounded-full border border-bamboo-200 bg-white px-3 py-1.5 text-xs font-semibold text-bamboo-800"
            >
              <span>List</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-bold tabular-nums ${
                  items.length > 0 ? "bg-bamboo-700 text-white" : "bg-bamboo-100 text-bamboo-600"
                }`}
              >
                {items.length}
              </span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-bamboo-700 hover:text-bamboo-900"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cream/95 backdrop-blur-lg border-t border-bamboo-100">
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl transition-colors ${
                    active
                      ? "bg-bamboo-100 font-semibold text-bamboo-900 ring-1 ring-bamboo-300"
                      : "font-medium text-bamboo-700 hover:bg-bamboo-100/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="block mt-3 px-4 py-3 text-center text-white bg-bamboo-700 rounded-xl font-semibold hover:bg-bamboo-800 transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
