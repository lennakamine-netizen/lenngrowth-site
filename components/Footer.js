import Link from 'next/link';

const footerLinks = {
  Services: [
    { href: '/services#ecommerce', label: 'Ecommerce Growth' },
    { href: '/services#marketing', label: 'Digital Marketing' },
    { href: '/services#ai', label: 'AI Automation' },
  ],
  Company: [
    { href: '/about', label: 'About' },
    { href: '/portfolio', label: 'Work' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ],
  Connect: [
    { href: 'https://linkedin.com/in/lenn-a-growth', label: 'LinkedIn', external: true },
    { href: 'mailto:lenn@lenngrowth.com', label: 'Email', external: true },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-brand-creamDark border-t border-brand-stoneLight/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-baseline gap-0.5 mb-4">
              <span className="font-display text-xl text-brand-charcoal">Lenn</span>
              <span className="font-display text-xl italic text-brand-warm">Growth</span>
            </Link>
            <p className="text-brand-stone text-sm leading-relaxed">
              Ecommerce growth, digital marketing, and AI automation for small businesses.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-sans font-medium text-sm text-brand-charcoal mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-sm text-brand-stone hover:text-brand-charcoal transition-colors duration-200"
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
        <div className="mt-12 pt-8 border-t border-brand-stoneLight/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-brand-stone">
            &copy; {new Date().getFullYear()} LennGrowth
          </p>
        </div>
      </div>
    </footer>
  );
}
