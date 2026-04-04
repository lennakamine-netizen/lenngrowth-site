import Link from 'next/link';

export default function ServiceCard({ icon, title, description, features, href }) {
  return (
    <div className="card hover:shadow-sm transition-all duration-300 group">
      <div className="w-12 h-12 rounded-card bg-brand-charcoal flex items-center justify-center mb-6">
        <span className="font-mono text-xs text-brand-amber">{icon}</span>
      </div>
      <h3 className="font-display text-h2 mb-3 text-brand-charcoal">{title}</h3>
      <p className="text-brand-stone text-sm leading-relaxed mb-5">{description}</p>
      {features && (
        <ul className="space-y-2 mb-6">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-brand-stone">
              <svg className="w-4 h-4 text-brand-amber mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}
      {href && (
        <Link href={href} className="btn-link">
          Learn more
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      )}
    </div>
  );
}
