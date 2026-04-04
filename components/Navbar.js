'use client';

import { useState } from 'react';
import Link from 'next/link';

const navLinks = [
  { href: '/services', label: 'Strategy' },
  { href: '/blog', label: 'SEO' },
  { href: '/portfolio', label: 'Resources' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-charcoal border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-baseline gap-0.5 group">
            <span className="font-display text-xl text-brand-cream">Lenn</span>
            <span className="font-display text-xl italic text-brand-amber">Growth</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 font-sans font-medium text-xs uppercase tracking-caps text-brand-cream/60 hover:text-brand-cream transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link href="/contact" className="inline-flex items-center justify-center px-6 py-2 rounded-full font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
              Start Growing
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-brand-cream/60 hover:text-brand-cream transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-white/[0.06] mt-2 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 font-sans font-medium text-xs uppercase tracking-caps text-brand-cream/60 hover:text-brand-cream transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 px-4">
              <Link href="/contact" className="btn-primary w-full text-center" onClick={() => setIsOpen(false)}>
                Start Growing
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
