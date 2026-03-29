import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Services',
  description:
    'Ecommerce growth, digital marketing, and AI automation services to scale your business smarter and faster.',
};

const serviceDetails = [
  {
    id: 'ecommerce',
    icon: '🛒',
    title: 'Ecommerce Growth',
    tagline: 'Turn your store into a revenue machine',
    description:
      "Whether you're launching a new store or scaling an existing one, I optimize every touchpoint — from your product pages to your checkout flow — to maximize conversions and average order value.",
    capabilities: [
      {
        name: 'Store Strategy & Setup',
        desc: 'Platform selection, store architecture, and product catalog optimization for maximum discoverability.',
      },
      {
        name: 'Conversion Rate Optimization',
        desc: 'A/B testing, heatmap analysis, and UX improvements to turn more visitors into paying customers.',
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
    icon: '📈',
    title: 'Digital Marketing',
    tagline: 'Data-driven campaigns that actually convert',
    description:
      "I don't just run ads — I build full-funnel marketing systems that attract, nurture, and convert your ideal customers across every channel that matters.",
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
    icon: '🤖',
    title: 'AI Automation',
    tagline: 'Work less, grow more — powered by AI',
    description:
      "I help brands harness AI to automate repetitive work, personalize at scale, and make smarter decisions. This isn't about replacing people — it's about amplifying what your team can do.",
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
      <section className="relative overflow-hidden section-padding pt-28 lg:pt-40 bg-grid">
        <div className="gradient-orb w-[400px] h-[400px] bg-brand-purple/20 -top-32 left-1/2 -translate-x-1/2" />
        <div className="relative max-w-4xl mx-auto text-center">
          <SectionHeading
            tag="Services"
            title={<>The Full <span className="gradient-text">Growth Stack</span></>}
            description="Three pillars of growth — ecommerce, marketing, and AI — working together to scale your business faster than any single service could alone."
          />
        </div>
      </section>

      {/* Service Detail Sections */}
      {serviceDetails.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 1 ? 'bg-brand-deeper' : ''}`}
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              {/* Left: Info */}
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-accent/20 to-brand-purple/20 flex items-center justify-center mb-6">
                  <span className="text-3xl">{service.icon}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-2">{service.title}</h2>
                <p className="text-brand-accent font-medium mb-4">{service.tagline}</p>
                <p className="text-gray-400 leading-relaxed mb-8">{service.description}</p>
                <Link href="/contact" className="btn-primary">
                  Discuss Your Project
                </Link>
              </div>

              {/* Right: Capabilities */}
              <div className="space-y-4">
                {service.capabilities.map((cap, i) => (
                  <div key={i} className="glass-card p-6 hover:bg-white/[0.05] transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-brand-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{cap.name}</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">{cap.desc}</p>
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
          <div className="glass-card p-12 lg:p-16 relative overflow-hidden">
            <div className="gradient-orb w-[250px] h-[250px] bg-brand-accent/10 -top-16 -right-16" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Custom <span className="gradient-text">Pricing</span> for Every Stage
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Whether you&apos;re a startup needing a single service or an established brand ready for the full stack — I&apos;ll build a package that fits your budget and goals.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="btn-primary">
                  Get a Custom Quote
                </Link>
                <Link href="/portfolio" className="btn-secondary">
                  See Past Results
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
