import Link from 'next/link';

export const metadata = {
  title: 'Work',
  description:
    'Case studies showing real results for ecommerce brands — revenue growth, cost reduction, and time saved through marketing and AI.',
};

const caseStudies = [
  {
    category: 'Ecommerce + Marketing',
    title: 'Bloom Beauty Co.',
    subtitle: 'DTC skincare brand',
    challenge:
      'Ads were barely breaking even at 1.2x ROAS. The store had a 1.8% conversion rate and acquisition costs were too high to be sustainable.',
    approach:
      'Tested new ad creative with AI-generated variations, redesigned product pages based on heatmap data, and set up cart abandonment emails with personalized offers.',
    results: [
      { metric: 'ROAS', before: '1.2x', after: '4.8x' },
      { metric: 'Conversion Rate', before: '1.8%', after: '4.2%' },
      { metric: 'Revenue', before: '$45K/mo', after: '$128K/mo' },
      { metric: 'Acq. Cost', before: '$62', after: '$28' },
    ],
    tags: ['Meta Ads', 'CRO', 'Email', 'Shopify'],
  },
  {
    category: 'AI Automation',
    title: 'Apex Supplements',
    subtitle: 'Health & fitness ecommerce',
    challenge:
      'The team was spending 30+ hours a week on customer support, inventory tracking, and social media. Growth had stalled because everyone was maxed out.',
    approach:
      'Set up an AI chatbot for common support questions, automated inventory alerts, and built a content pipeline that handles social posting.',
    results: [
      { metric: 'Support Time', before: '30 hrs/wk', after: '8 hrs/wk' },
      { metric: 'Response Time', before: '4 hours', after: '< 2 min' },
      { metric: 'Content Output', before: '3 posts/wk', after: '14 posts/wk' },
      { metric: 'Revenue', before: '$200K/mo', after: '$340K/mo' },
    ],
    tags: ['AI Chatbot', 'Automation', 'Content', 'Zapier'],
  },
  {
    category: 'Full Stack',
    title: 'Nomad Gear',
    subtitle: 'Outdoor adventure equipment — brand new',
    challenge:
      'Starting from zero in a competitive space. Needed to reach profitability within 6 months on a tight budget.',
    approach:
      'Built the store, created an SEO content strategy, set up influencer partnerships, and ran ad tests across Meta and Google to find what worked.',
    results: [
      { metric: 'Time to Profit', before: 'N/A', after: '4 months' },
      { metric: 'Monthly Revenue', before: '$0', after: '$67K/mo' },
      { metric: 'Email List', before: '0', after: '12,400' },
      { metric: 'Organic Traffic', before: '0', after: '8,200/mo' },
    ],
    tags: ['Brand Launch', 'SEO', 'Paid Ads', 'Influencer'],
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-28 lg:pt-40">
        <div className="max-w-3xl mx-auto text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#928B84] mb-4 block">Case Studies</span>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.12] mb-6 text-[#3D3833]">
            Some results from people I&apos;ve <span className="accent-text">helped.</span>
          </h1>
          <p className="text-[#928B84] leading-relaxed max-w-xl mx-auto">
            Real numbers from real projects. I try to be straightforward about what worked and why.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding pt-8">
        <div className="max-w-6xl mx-auto space-y-10">
          {caseStudies.map((study, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="p-8 lg:p-10 border-b border-[#B5AEA7]/20">
                <span className="text-xs text-[#928B84] mb-2 block">{study.category}</span>
                <h2 className="font-display text-2xl sm:text-3xl text-[#3D3833]">{study.title}</h2>
                <p className="text-[#928B84] text-sm mt-1">{study.subtitle}</p>
              </div>

              <div className="p-8 lg:p-10 grid lg:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-sans font-medium text-xs text-[#3D3833] mb-2 uppercase tracking-wide">The Situation</h3>
                    <p className="text-[#928B84] leading-relaxed text-sm">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-sans font-medium text-xs text-[#3D3833] mb-2 uppercase tracking-wide">What I Did</h3>
                    <p className="text-[#928B84] leading-relaxed text-sm">{study.approach}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {study.tags.map((tag, j) => (
                      <span key={j} className="badge-warm">{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {study.results.map((r, j) => (
                    <div key={j} className="card-soft p-5">
                      <div className="text-xs text-[#928B84] mb-3">{r.metric}</div>
                      <div className="text-xs text-[#928B84] line-through mb-1">{r.before}</div>
                      <div className="font-display text-2xl text-[#C4956A]">{r.after}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Note */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-[#C4956A]/5 border border-[#C4956A]/15 rounded-[12px] p-6 text-center">
          <p className="text-sm text-[#928B84]">
            <strong className="text-[#C4956A]">Note:</strong> These are example case studies. I&apos;ll replace them with real client work as projects wrap up.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-[#3D3833] mb-4">
            Curious what this could look like for you?
          </h2>
          <p className="text-[#928B84] mb-8">
            Every business is different. Let&apos;s talk about yours.
          </p>
          <Link href="/contact" className="btn-primary">
            Let&apos;s Chat
          </Link>
        </div>
      </section>
    </>
  );
}
