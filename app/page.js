import Link from 'next/link';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    icon: '01',
    title: 'Ecommerce Growth',
    description:
      'Store optimization, product positioning, and conversion funnels that turn browsers into repeat buyers. Built on data, not guesswork.',
    features: [
      'Store setup & optimization',
      'Conversion rate optimization',
      'Product page copywriting',
      'Checkout flow improvements',
    ],
    href: '/services#ecommerce',
  },
  {
    icon: '02',
    title: 'Digital Marketing',
    description:
      'Paid, organic, and email channels working together — measured by revenue, not impressions. Campaigns that compound over time.',
    features: [
      'Paid ads (Meta, Google, TikTok)',
      'SEO & content strategy',
      'Email & SMS marketing',
      'Social media management',
    ],
    href: '/services#marketing',
  },
  {
    icon: '03',
    title: 'AI Automation',
    description:
      'Automate repetitive tasks, personalize customer experiences, and make data-backed decisions — so your team can focus on what matters.',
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
    quote: "LennGrowth completely transformed our ecommerce operation. Revenue doubled in 6 months with their methodical approach.",
    name: 'Sarah Chen',
    role: 'Founder, Bloom Beauty Co.',
  },
  {
    quote: "The AI automation setup alone saved us 20+ hours a week. We run leaner and grow faster than before.",
    name: 'Marcus Rivera',
    role: 'CEO, Apex Supplements',
  },
  {
    quote: "A marketing partner who understands data and creativity equally. Our ROAS went from 2x to 5.8x.",
    name: 'Emily Tran',
    role: 'Head of Growth, Nomad Gear',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative bg-brand-charcoal text-brand-cream section-padding pt-28 lg:pt-40">
        <div className="max-w-7xl mx-auto text-center">
          <span className="section-tag mb-6 block">
            Growth Strategy &middot; Ecommerce &middot; AI
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.1] mb-6 text-brand-cream">
            Build traffic that{' '}
            <span className="accent-text">compounds.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-brand-cream/60 leading-relaxed mb-10">
            We help content-first businesses build durable online presence through clear strategy and deliberate execution. No shortcuts — just compounding growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
              Start Growing
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps border border-brand-cream/30 text-brand-cream hover:border-brand-cream transition-all duration-300">
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="section-padding py-16">
        <div className="max-w-7xl mx-auto">
          <div className="card p-8 lg:p-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-3xl sm:text-4xl text-brand-amber mb-1">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-caps text-brand-stone">{stat.label}</div>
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
            title={<>Everything you need to <span className="accent-text">scale.</span></>}
            description="From launching your first ad to building AI-powered automation workflows — we cover the full growth stack so you can focus on your product."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="section-padding bg-brand-charcoal text-brand-cream">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Process"
            title={<>How it <span className="accent-text">works.</span></>}
            description="A clear, repeatable process designed around compounding results."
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
                desc: 'We implement everything — optimized campaigns, automation workflows, AI integrations — and launch with precision.',
              },
              {
                step: '03',
                title: 'Scale & Optimize',
                desc: 'Continuous monitoring, testing, and optimization to compound your results month over month.',
              },
            ].map((item, i) => (
              <div key={i} className="card-dark p-8 relative">
                <span className="font-mono text-[10px] uppercase tracking-caps text-brand-amber mb-4 block">
                  Step {item.step}
                </span>
                <h3 className="font-display text-h2 mb-3 text-brand-cream">{item.title}</h3>
                <p className="text-sm text-brand-cream/50 leading-relaxed">{item.desc}</p>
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
            title={<>What clients <span className="accent-text">say.</span></>}
            description="Real results from real brands."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-brand-amber" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-brand-stone text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <div className="font-sans font-medium text-sm text-brand-charcoal">{t.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-caps text-brand-stone">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-brand-charcoal rounded-card p-12 lg:p-16">
            <h2 className="font-display text-3xl sm:text-4xl text-brand-cream mb-4">
              Ready to <span className="accent-text">grow?</span>
            </h2>
            <p className="text-brand-cream/50 max-w-xl mx-auto mb-8">
              Let&apos;s talk about your business goals and build a plan around compounding growth. No pressure — just clarity on your next move.
            </p>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
              Book Your Strategy Call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
