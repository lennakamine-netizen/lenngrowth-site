import Link from 'next/link';

const footerLinks = {
  Services: [
    { href: '/services#ecommerce', label: 'Ecommerce Growth' },
    { href: '/services#marketing', label: 'Digital Marketing' },
    { href: '/services#ai', label: 'AI Automation' },
  ],
  Company: [
    { href: '/about', label: 'About' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ],
  Connect: [
    { href: 'https://linkedin.com/in/lenn-a-growth', label: 'LinkedIn', external: true },
    { href: 'https://twitter.com', label: 'Twitter / X', external: true },
    { href: 'mailto:lenn@lenngrowth.com', label: 'Email', external: true },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-baseline gap-0.5 mb-4">
              <span className="font-display text-xl text-brand-cream">Lenn</span>
              <span className="font-display text-xl italic text-brand-amber">Growth</span>
            </Link>
            <p className="text-brand-cream/40 text-sm leading-relaxed">
              Clear strategy and deliberate execution for content-first businesses. Ecommerce, marketing, and AI automation.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-mono text-[10px] uppercase tracking-caps text-brand-amber mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-sm text-brand-cream/40 hover:text-brand-cream transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] uppercase tracking-caps text-brand-cream/30">
            &copy; {new Date().getFullYear()} LennGrowth. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="font-mono text-[10px] uppercase tracking-caps text-brand-cream/30 hover:text-brand-cream/60 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="font-mono text-[10px] uppercase tracking-caps text-brand-cream/30 hover:text-brand-cream/60 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
