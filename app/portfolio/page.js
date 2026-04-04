import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Portfolio',
  description:
    'Case studies and results from ecommerce brands scaled with marketing strategy and AI automation.',
};

const caseStudies = [
  {
    category: 'Ecommerce + Marketing',
    title: 'Bloom Beauty Co.',
    subtitle: 'DTC skincare brand',
    challenge:
      'Struggling with a 1.2x ROAS on Meta ads and a 1.8% conversion rate on their Shopify store. Customer acquisition cost was eating into margins.',
    approach:
      'Rebuilt their ad creative strategy with AI-generated variations, optimized product pages with heatmap data, and implemented abandoned cart automation with personalized offers.',
    results: [
      { metric: 'ROAS', before: '1.2x', after: '4.8x' },
      { metric: 'Conversion Rate', before: '1.8%', after: '4.2%' },
      { metric: 'Revenue', before: '$45K/mo', after: '$128K/mo' },
      { metric: 'CAC', before: '$62', after: '$28' },
    ],
    tags: ['Meta Ads', 'CRO', 'Email Automation', 'Shopify'],
  },
  {
    category: 'AI Automation',
    title: 'Apex Supplements',
    subtitle: 'Health & fitness ecommerce',
    challenge:
      'Team spending 30+ hours per week on manual customer support, inventory tracking, and social media posting. Growth was stalling because the team was maxed out.',
    approach:
      'Deployed an AI-powered customer support chatbot, automated inventory alerts and reorder workflows, and built an AI content pipeline for social media.',
    results: [
      { metric: 'Support Time', before: '30 hrs/wk', after: '8 hrs/wk' },
      { metric: 'Response Time', before: '4 hours', after: '< 2 min' },
      { metric: 'Content Output', before: '3 posts/wk', after: '14 posts/wk' },
      { metric: 'Revenue', before: '$200K/mo', after: '$340K/mo' },
    ],
    tags: ['AI Chatbot', 'Workflow Automation', 'Content AI', 'Zapier'],
  },
  {
    category: 'Full Stack Growth',
    title: 'Nomad Gear',
    subtitle: 'Outdoor adventure equipment',
    challenge:
      'Launching a new DTC brand in a competitive space. Needed to go from zero to profitable within 6 months with a limited budget.',
    approach:
      'Built the brand from scratch — ecommerce store, SEO-optimized content strategy, influencer partnerships, and AI-driven ad testing across Meta and Google.',
    results: [
      { metric: 'Time to Profit', before: 'N/A', after: '4 months' },
      { metric: 'Monthly Revenue', before: '$0', after: '$67K/mo' },
      { metric: 'Email List', before: '0', after: '12,400' },
      { metric: 'Organic Traffic', before: '0', after: '8,200/mo' },
    ],
    tags: ['Brand Launch', 'SEO', 'Paid Ads', 'Influencer Marketing'],
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-charcoal text-brand-cream section-padding pt-28 lg:pt-40">
        <div className="max-w-4xl mx-auto text-center">
          <span className="section-tag mb-6 block">Portfolio</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] mb-6 text-brand-cream">
            Real brands, real <span className="accent-text">results.</span>
          </h1>
          <p className="text-base text-brand-cream/60 leading-relaxed max-w-2xl mx-auto">
            A look at how we&apos;ve helped ecommerce brands grow with marketing strategy, AI automation, and deliberate execution.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto space-y-12">
          {caseStudies.map((study, i) => (
            <div key={i} className="card overflow-hidden">
              {/* Header */}
              <div className="p-8 lg:p-10 border-b border-brand-charcoal/[0.06]">
                <span className="font-mono text-[10px] uppercase tracking-caps text-brand-amber mb-2 block">
                  {study.category}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-brand-charcoal">{study.title}</h2>
                <p className="text-brand-stone text-sm mt-1">{study.subtitle}</p>
              </div>

              <div className="p-8 lg:p-10 grid lg:grid-cols-2 gap-10">
                {/* Left: Story */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-caps text-brand-charcoal mb-2">
                      The Challenge
                    </h3>
                    <p className="text-brand-stone leading-relaxed text-sm">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-caps text-brand-charcoal mb-2">
                      The Approach
                    </h3>
                    <p className="text-brand-stone leading-relaxed text-sm">{study.approach}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {study.tags.map((tag, j) => (
                      <span key={j} className="badge-amber">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Results */}
                <div className="grid grid-cols-2 gap-4">
                  {study.results.map((r, j) => (
                    <div key={j} className="bg-brand-cream rounded-card p-5">
                      <div className="font-mono text-[10px] uppercase tracking-caps text-brand-stone mb-3">
                        {r.metric}
                      </div>
                      <div className="text-xs text-brand-stone line-through mb-1">{r.before}</div>
                      <div className="font-display text-2xl text-brand-amber">{r.after}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Note about placeholder data */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-brand-amber/5 border border-brand-amber/20 rounded-card p-6 text-center">
          <p className="text-sm text-brand-stone">
            <strong className="text-brand-amber">Note:</strong> These are example case studies. Replace them with your real client results as you complete projects.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-brand-charcoal mb-4">
            Want results like <span className="accent-text">these?</span>
          </h2>
          <p className="text-brand-stone mb-8">
            Every business is different. Let&apos;s figure out the right path to growth for yours.
          </p>
          <Link href="/contact" className="btn-primary">
            Book Your Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
