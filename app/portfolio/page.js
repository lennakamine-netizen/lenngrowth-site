import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Portfolio',
  description:
    'Case studies and results from ecommerce brands scaled with AI-powered marketing and automation.',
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
      <section className="relative overflow-hidden section-padding pt-28 lg:pt-40 bg-grid">
        <div className="gradient-orb w-[400px] h-[400px] bg-brand-accent/15 -top-32 left-1/4" />
        <div className="relative max-w-4xl mx-auto text-center">
          <SectionHeading
            tag="Portfolio"
            title={<>Real Brands, Real <span className="gradient-text">Results</span></>}
            description="Here's a look at how I've helped ecommerce brands grow with marketing strategy, AI automation, and data-driven execution."
          />
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto space-y-12">
          {caseStudies.map((study, i) => (
            <div key={i} className="glass-card overflow-hidden">
              {/* Header */}
              <div className="p-8 lg:p-10 border-b border-white/[0.06]">
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent mb-2 block">
                  {study.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold">{study.title}</h2>
                <p className="text-gray-500 text-sm mt-1">{study.subtitle}</p>
              </div>

              <div className="p-8 lg:p-10 grid lg:grid-cols-2 gap-10">
                {/* Left: Story */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      The Challenge
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-2">
                      The Approach
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm">{study.approach}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {study.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="px-3 py-1 text-xs font-medium rounded-full border border-white/10 text-gray-400 bg-white/[0.02]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Results */}
                <div className="grid grid-cols-2 gap-4">
                  {study.results.map((r, j) => (
                    <div key={j} className="bg-white/[0.02] rounded-xl p-5 border border-white/[0.04]">
                      <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">
                        {r.metric}
                      </div>
                      <div className="text-sm text-gray-500 line-through mb-1">{r.before}</div>
                      <div className="text-2xl font-bold gradient-text">{r.after}</div>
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
        <div className="bg-brand-accent/5 border border-brand-accent/20 rounded-xl p-6 text-center">
          <p className="text-sm text-gray-400">
            <strong className="text-brand-accent">Note:</strong> These are example case studies. Replace them with your real client results as you complete projects.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Want Results Like <span className="gradient-text">These</span>?
          </h2>
          <p className="text-gray-400 mb-8">
            Every business is different. Let&apos;s figure out the fastest path to growth for yours.
          </p>
          <Link href="/contact" className="btn-primary text-base px-10 py-4">
            Book Your Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
