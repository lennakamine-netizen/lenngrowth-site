import Link from 'next/link';

const footerLinks = {
  Services: [
    { href: '/services#ecommerce', label: 'Ecommerce Growth' },
    { href: '/services#marketing', label: 'Digital Marketing' },
    { href: '/services#ai', label: 'AI Automation' },
    { href: '/services#strategy', label: 'Growth Strategy' },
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
    { href: 'mailto:lenn.akamine@gmail.com', label: 'Email', external: true },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-brand-deeper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-purple flex items-center justify-center">
                <span className="text-brand-dark font-bold text-sm">LG</span>
              </div>
              <span className="text-xl font-bold">
                lenn<span className="gradient-text">growth</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              AI-powered ecommerce and marketing solutions that help businesses scale smarter, faster, and more profitably.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-sm text-gray-500 hover:text-brand-accent transition-colors duration-200"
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
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} LennGrowth. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-sm text-gray-600 hover:text-gray-400 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-sm text-gray-600 hover:text-gray-400 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
