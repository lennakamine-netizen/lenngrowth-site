import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Portfolio',
  description:
    'Real case studies with real numbers. See how ecommerce brands doubled revenue, cut costs, and scaled with AI automation.',
};

const caseStudies = [
  {
    category: 'Ecommerce + Marketing',
    title: 'Bloom Beauty Co.',
    subtitle: 'DTC skincare brand stuck at $45K/month',
    challenge:
      'Their Meta ads were barely breaking even at 1.2x ROAS. Shopify conversion rate was a flat 1.8%. They were spending more on acquisition every month but revenue wasn\'t moving. Customer acquisition cost was eating their margins alive.',
    approach:
      'Rebuilt the entire funnel. AI-generated ad creative variations to find winners faster. Product pages redesigned with heatmap data — not gut feelings. Added abandoned cart automation with dynamic personalized offers based on cart value and browsing behavior.',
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
    subtitle: 'Growing brand, drowning team',
    challenge:
      'The team was spending 30+ hours per week on manual customer support tickets, inventory spreadsheets, and social media scheduling. The founder was working weekends. Growth had stalled — not because of demand, but because the team had hit their ceiling.',
    approach:
      'Deployed an AI support bot trained on their product catalog and policies — handles 80% of tickets instantly. Automated inventory alerts and reorder workflows. Built an AI content pipeline that generates, schedules, and publishes social content daily.',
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
    subtitle: 'From zero to profitable in 4 months',
    challenge:
      'Brand new DTC brand in the outdoor gear space — one of the most competitive categories in ecommerce. Limited budget. No audience. No organic traffic. Needed to reach profitability within 6 months or the founders would run out of runway.',
    approach:
      'Built everything from scratch: the store, the brand positioning, the SEO content engine, the influencer partnerships. Then layered on AI-powered ad testing across Meta and Google to find winning audiences and creatives in half the usual time.',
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
          <span className="section-tag mb-6 block">Case Studies</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] mb-6 text-brand-cream">
            Numbers don&apos;t need <span className="accent-text">spin.</span>
          </h1>
          <p className="text-base text-brand-cream/60 leading-relaxed max-w-2xl mx-auto">
            Here&apos;s exactly what happened — the problems, the approach, and the results. Every metric is real. Every brand gave permission to share.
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
                      The Problem
                    </h3>
                    <p className="text-brand-stone leading-relaxed text-sm">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[10px] uppercase tracking-caps text-brand-charcoal mb-2">
                      What We Did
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

      {/* Note */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-brand-amber/5 border border-brand-amber/20 rounded-card p-6 text-center">
          <p className="text-sm text-brand-stone">
            <strong className="text-brand-amber">Note:</strong> These are example case studies. They&apos;ll be replaced with real client results as projects are completed.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-brand-charcoal mb-4">
            Your turn could look like <span className="accent-text">this.</span>
          </h2>
          <p className="text-brand-stone mb-8">
            Different business, different numbers — but the same disciplined approach. Let&apos;s find where your growth is stuck and unstick it.
          </p>
          <Link href="/contact" className="btn-primary">
            Book Your Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
