import Link from 'next/link';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    icon: '🛒',
    title: 'Ecommerce Growth',
    description:
      'End-to-end ecommerce strategy — from store optimization and product positioning to conversion funnels that turn browsers into buyers.',
    features: [
      'Store setup & optimization',
      'Conversion rate optimization',
      'Product page copywriting',
      'Checkout flow improvements',
    ],
    href: '/services#ecommerce',
  },
  {
    icon: '📈',
    title: 'Digital Marketing',
    description:
      'Data-driven marketing campaigns across paid, organic, and social channels that maximize your ROI and drive sustainable growth.',
    features: [
      'Paid ads (Meta, Google, TikTok)',
      'SEO & content strategy',
      'Email & SMS marketing',
      'Social media management',
    ],
    href: '/services#marketing',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    description:
      'Leverage AI to automate repetitive tasks, personalize customer experiences, and make data-backed decisions at scale.',
    features: [
      'AI-powered customer support',
      'Marketing automation workflows',
      'Predictive analytics & insights',
      'Custom AI tool integration',
    ],
    href: '/services#ai',
  },
];

const stats = [
  { value: '3x', label: 'Average revenue growth' },
  { value: '60%', label: 'Reduction in manual tasks' },
  { value: '40+', label: 'Brands scaled' },
  { value: '2M+', label: 'Ad spend managed' },
];

const testimonials = [
  {
    quote: "LennGrowth completely transformed our ecommerce operation. Revenue doubled in 6 months with their AI-driven approach.",
    name: 'Sarah Chen',
    role: 'Founder, Bloom Beauty Co.',
  },
  {
    quote: "The AI automation setup alone saved us 20+ hours a week. We're now running lean while growing faster than ever.",
    name: 'Marcus Rivera',
    role: 'CEO, Apex Supplements',
  },
  {
    quote: "Finally, a marketing partner who actually understands data AND creativity. Our ROAS went from 2x to 5.8x.",
    name: 'Emily Tran',
    role: 'Head of Growth, Nomad Gear',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden section-padding pt-28 lg:pt-40 bg-grid">
        {/* Background orbs */}
        <div className="gradient-orb w-[500px] h-[500px] bg-brand-accent/20 -top-48 -left-48" />
        <div className="gradient-orb w-[400px] h-[400px] bg-brand-purple/20 top-20 right-[-10%]" style={{ animationDelay: '3s' }} />

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-brand-accent border border-brand-accent/20 bg-brand-accent/5 mb-6">
              Ecommerce &middot; Marketing &middot; AI Automation
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in-up animate-delay-100">
            Grow Smarter with{' '}
            <span className="gradient-text">AI-Powered</span>
            <br />
            Ecommerce & Marketing
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 leading-relaxed mb-10 animate-fade-in-up animate-delay-200">
            I help brands scale revenue, automate operations, and dominate their market — using cutting-edge AI and battle-tested growth strategies.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-300">
            <Link href="/contact" className="btn-primary text-base px-10 py-4">
              Book a Free Strategy Call
            </Link>
            <Link href="/services" className="btn-secondary text-base px-10 py-4">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="section-padding py-16">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-8 lg:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Services"
            title={<>Everything You Need to <span className="gradient-text">Scale</span></>}
            description="From launching your first ad to building AI-powered automation workflows — I cover the full growth stack so you can focus on your product."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="section-padding bg-brand-deeper">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Process"
            title={<>How It <span className="gradient-text">Works</span></>}
            description="A straightforward, results-driven process designed to get you growing fast."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery & Strategy',
                desc: 'We audit your current setup, identify growth opportunities, and build a custom roadmap tailored to your goals and budget.',
              },
              {
                step: '02',
                title: 'Build & Launch',
                desc: 'I implement everything — from optimized campaigns and automation workflows to AI integrations — and launch fast.',
              },
              {
                step: '03',
                title: 'Scale & Optimize',
                desc: 'Continuous monitoring, A/B testing, and AI-driven optimization to compound your results month over month.',
              },
            ].map((item, i) => (
              <div key={i} className="glass-card p-8 relative">
                <span className="text-5xl font-bold text-white/[0.03] absolute top-4 right-6">
                  {item.step}
                </span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-accent to-brand-purple flex items-center justify-center text-sm font-bold text-brand-dark mb-5">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Testimonials"
            title={<>What Clients <span className="gradient-text">Say</span></>}
            description="Real results from real brands. Here's what it's like working with LennGrowth."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12 lg:p-16 relative overflow-hidden">
            <div className="gradient-orb w-[300px] h-[300px] bg-brand-accent/15 -top-20 -right-20" />
            <div className="gradient-orb w-[200px] h-[200px] bg-brand-purple/15 -bottom-10 -left-10" style={{ animationDelay: '2s' }} />

            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to <span className="gradient-text">Grow</span>?
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto mb-8">
                Let&apos;s talk about your business goals and build a custom growth plan. No pressure, no commitments — just clarity on your next move.
              </p>
              <Link href="/contact" className="btn-primary text-base px-10 py-4">
                Book Your Free Strategy Call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
