import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Services',
  description:
    'Ecommerce growth, performance marketing, and AI automation — built as one integrated system. Not three separate agencies.',
};

const serviceDetails = [
  {
    id: 'ecommerce',
    number: '01',
    title: 'Ecommerce Growth',
    tagline: 'Stop leaving money on the table',
    description:
      "You're getting traffic. But your conversion rate is stuck, your average order value is flat, and customers buy once and disappear. We fix the entire journey — from the first click to the fifth purchase.",
    capabilities: [
      {
        name: 'Store Architecture',
        desc: 'Navigation, category structure, and product discovery designed around how your customers actually shop — not how your team organized the catalog.',
      },
      {
        name: 'Conversion Optimization',
        desc: 'We A/B test everything that matters. Product pages, CTAs, pricing display, trust signals. Small changes, compounding results.',
      },
      {
        name: 'Product Page Copy',
        desc: 'Your product pages should sell as hard as your best salesperson. We write copy that answers objections before they form.',
      },
      {
        name: 'Retention & LTV',
        desc: 'Cart recovery, post-purchase sequences, loyalty programs, and win-back campaigns. Because acquiring a customer is expensive — keeping one shouldn\'t be.',
      },
    ],
  },
  {
    id: 'marketing',
    number: '02',
    title: 'Digital Marketing',
    tagline: 'Every dollar should earn its place',
    description:
      "Running ads without a system is just gambling with better graphics. We build full-funnel marketing machines where paid, organic, and email work together — so your cost per acquisition drops every month.",
    capabilities: [
      {
        name: 'Paid Acquisition',
        desc: 'Meta, Google, TikTok — we run them all. But we don\'t just optimize for clicks. We optimize for profit, factoring in LTV, margins, and return windows.',
      },
      {
        name: 'SEO & Content',
        desc: 'Content that ranks is only half the battle. We build content systems that rank AND convert — turning organic traffic into revenue, not just pageviews.',
      },
      {
        name: 'Email & SMS',
        desc: 'Your email list is your most valuable asset and you\'re probably under-using it. Automated sequences, smart segmentation, and campaigns that drive 30-40% of total revenue.',
      },
      {
        name: 'Social Growth',
        desc: 'Content strategy, community building, and audience development. We help you build an owned audience that doesn\'t disappear when an algorithm changes.',
      },
    ],
  },
  {
    id: 'ai',
    number: '03',
    title: 'AI Automation',
    tagline: 'Your team is too talented for busywork',
    description:
      "You hired smart people. They're spending their days on tasks a machine could do in seconds. We build the AI layer that handles the repetitive work — so your team can focus on strategy, creativity, and the things that actually move the needle.",
    capabilities: [
      {
        name: 'AI Customer Support',
        desc: 'Chatbots that actually help. Trained on your brand voice, your products, your policies. They handle 80% of inquiries so your team handles the 20% that matter.',
      },
      {
        name: 'Marketing Automation',
        desc: 'Lead scoring, content generation, ad optimization, campaign triggers — all running in the background while you focus on big-picture strategy.',
      },
      {
        name: 'Predictive Analytics',
        desc: 'Stop reacting and start anticipating. Demand forecasting, churn prediction, and inventory optimization that catch problems before they cost you money.',
      },
      {
        name: 'Custom AI Tools',
        desc: 'Off-the-shelf tools only go so far. We build bespoke AI solutions tailored to your specific workflows, data, and business logic.',
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-charcoal text-brand-cream section-padding pt-28 lg:pt-40">
        <div className="max-w-4xl mx-auto text-center">
          <span className="section-tag mb-6 block">Services</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] mb-6 text-brand-cream">
            One growth partner.<br />
            Not three <span className="accent-text">agencies.</span>
          </h1>
          <p className="text-base text-brand-cream/60 leading-relaxed max-w-2xl mx-auto">
            Ecommerce, marketing, and AI don&apos;t work in silos — and neither should your growth team. We built an integrated stack because the compounding happens at the intersections.
          </p>
        </div>
      </section>

      {/* Service Detail Sections */}
      {serviceDetails.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 1 ? 'bg-brand-charcoal text-brand-cream' : ''}`}
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left: Info */}
              <div>
                <span className="font-mono text-[10px] uppercase tracking-caps text-brand-amber mb-4 block">
                  {service.number}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl mb-2">{service.title}</h2>
                <p className={`font-sans text-sm font-medium mb-4 ${index % 2 === 1 ? 'text-brand-amberLight' : 'text-brand-amber'}`}>
                  {service.tagline}
                </p>
                <p className={`leading-relaxed mb-8 text-sm ${index % 2 === 1 ? 'text-brand-cream/60' : 'text-brand-stone'}`}>
                  {service.description}
                </p>
                <Link href="/contact" className="btn-primary">
                  Let&apos;s Talk About This
                </Link>
              </div>

              {/* Right: Capabilities */}
              <div className="space-y-4">
                {service.capabilities.map((cap, i) => (
                  <div key={i} className={`rounded-card p-6 transition-all duration-300 ${index % 2 === 1 ? 'bg-brand-charcoalMid hover:bg-brand-charcoalMid/80' : 'card hover:shadow-sm'}`}>
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-card bg-brand-amber/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-brand-amber" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-sans font-medium text-sm mb-1">{cap.name}</h4>
                        <p className={`text-sm leading-relaxed ${index % 2 === 1 ? 'text-brand-cream/50' : 'text-brand-stone'}`}>
                          {cap.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Pricing CTA */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-brand-charcoal rounded-card p-12 lg:p-16">
            <h2 className="font-display text-3xl sm:text-4xl text-brand-cream mb-4">
              No packages. No <span className="accent-text">tiers.</span>
            </h2>
            <p className="text-brand-cream/50 max-w-xl mx-auto mb-8">
              Every business is at a different stage. We&apos;ll scope the work around your actual goals and budget — not force you into a box someone else designed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
                Get a Custom Proposal
              </Link>
              <Link href="/portfolio" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps border border-brand-cream/30 text-brand-cream hover:border-brand-cream transition-all duration-300">
                See What We&apos;ve Built
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
