import Link from 'next/link';

export default function ServiceCard({ icon, title, description, features, href }) {
  return (
    <div className="glass-card p-8 hover:bg-white/[0.05] transition-all duration-300 group">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-accent/20 to-brand-purple/20 flex items-center justify-center mb-6 group-hover:glow-sm transition-all duration-300">
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed mb-5">{description}</p>
      {features && (
        <ul className="space-y-2 mb-6">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
              <svg className="w-4 h-4 text-brand-accent mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}
      {href && (
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent hover:text-brand-accentLight transition-colors"
        >
          Learn more
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </div>
  );
}
