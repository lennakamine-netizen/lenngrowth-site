import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Services',
  description:
    'Ecommerce growth, digital marketing, and AI automation services. Clear strategy, deliberate execution, compounding results.',
};

const serviceDetails = [
  {
    id: 'ecommerce',
    number: '01',
    title: 'Ecommerce Growth',
    tagline: 'Turn your store into a reliable revenue engine',
    description:
      "Whether you're launching a new store or scaling an existing one, we optimize every touchpoint — from product pages to checkout flow — to increase conversions and average order value.",
    capabilities: [
      {
        name: 'Store Strategy & Setup',
        desc: 'Platform selection, store architecture, and product catalog optimization for discoverability.',
      },
      {
        name: 'Conversion Rate Optimization',
        desc: 'A/B testing, heatmap analysis, and UX improvements that turn more visitors into paying customers.',
      },
      {
        name: 'Product Page Optimization',
        desc: 'Compelling copy, strategic imagery guidance, and social proof placement that drives purchases.',
      },
      {
        name: 'Checkout & Retention',
        desc: 'Cart abandonment recovery, post-purchase flows, and loyalty programs that increase lifetime value.',
      },
    ],
  },
  {
    id: 'marketing',
    number: '02',
    title: 'Digital Marketing',
    tagline: 'Campaigns measured by revenue, not impressions',
    description:
      "We build full-funnel marketing systems that attract, nurture, and convert your ideal customers across every channel that matters.",
    capabilities: [
      {
        name: 'Paid Advertising',
        desc: 'ROI-focused campaigns on Meta, Google, TikTok, and emerging platforms with continuous optimization.',
      },
      {
        name: 'SEO & Content Strategy',
        desc: 'Keyword research, on-page optimization, and content calendars that build organic traffic over time.',
      },
      {
        name: 'Email & SMS Marketing',
        desc: 'Automated sequences, segmentation strategies, and campaigns that drive repeat revenue.',
      },
      {
        name: 'Social Media Management',
        desc: 'Content creation, community management, and growth strategies across key platforms.',
      },
    ],
  },
  {
    id: 'ai',
    number: '03',
    title: 'AI Automation',
    tagline: 'Work less, grow more — powered by automation',
    description:
      "We help brands harness AI to automate repetitive work, personalize at scale, and make smarter decisions. Not about replacing people — about amplifying what your team can do.",
    capabilities: [
      {
        name: 'AI Customer Support',
        desc: 'Intelligent chatbots and support automation that handle 80% of inquiries while maintaining your brand voice.',
      },
      {
        name: 'Marketing Automation',
        desc: 'AI-powered workflows for lead scoring, content generation, ad optimization, and campaign management.',
      },
      {
        name: 'Predictive Analytics',
        desc: 'Demand forecasting, customer behavior prediction, and inventory optimization using machine learning.',
      },
      {
        name: 'Custom AI Integration',
        desc: 'Bespoke AI tools and integrations tailored to your specific business processes and tech stack.',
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
            The full <span className="accent-text">growth stack.</span>
          </h1>
          <p className="text-base text-brand-cream/60 leading-relaxed max-w-2xl mx-auto">
            Three pillars of growth — ecommerce, marketing, and AI — working together to scale your business faster than any single service could alone.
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
                  Discuss Your Project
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
              Custom <span className="accent-text">pricing</span> for every stage.
            </h2>
            <p className="text-brand-cream/50 max-w-xl mx-auto mb-8">
              Whether you&apos;re a startup needing a single service or an established brand ready for the full stack — we&apos;ll build a package that fits your budget and goals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
                Get a Custom Quote
              </Link>
              <Link href="/portfolio" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps border border-brand-cream/30 text-brand-cream hover:border-brand-cream transition-all duration-300">
                See Past Results
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
