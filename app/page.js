import Link from 'next/link';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    icon: '01',
    title: 'Ecommerce Growth',
    description:
      'Your store gets traffic but not enough sales. We fix that — rebuilding your product pages, checkout flow, and retention loops until every visitor is worth more.',
    features: [
      'Store architecture that converts',
      'Product pages that sell while you sleep',
      'Cart recovery that actually recovers',
      'Post-purchase flows that build loyalty',
    ],
    href: '/services#ecommerce',
  },
  {
    icon: '02',
    title: 'Digital Marketing',
    description:
      'Most ad spend is wasted. We build full-funnel systems where paid, organic, and email reinforce each other — so every dollar works harder next month than it did this one.',
    features: [
      'Paid ads that pay for themselves',
      'SEO content that ranks and converts',
      'Email sequences that drive repeat revenue',
      'Social that builds real audience',
    ],
    href: '/services#marketing',
  },
  {
    icon: '03',
    title: 'AI Automation',
    description:
      'Your team is buried in tasks that a machine could handle in seconds. We set up the AI systems that free your people to do the work only humans can do.',
    features: [
      'Support bots that sound like your brand',
      'Workflows that run without you',
      'Analytics that predict, not just report',
      'Custom AI tools built for your stack',
    ],
    href: '/services#ai',
  },
];

const stats = [
  { value: '3x', label: 'Average revenue growth' },
  { value: '60%', label: 'Less time on manual tasks' },
  { value: '40+', label: 'Brands scaled' },
  { value: '$2M+', label: 'Ad spend managed profitably' },
];

const testimonials = [
  {
    quote: "We were stuck at $45K/month for a year. Six months with LennGrowth and we crossed $128K. They didn't just run ads — they rebuilt how our entire funnel works.",
    name: 'Sarah Chen',
    role: 'Founder, Bloom Beauty Co.',
  },
  {
    quote: "I was working 70-hour weeks doing everything myself. The automation setup freed up 20+ hours a week overnight. Now we grow faster with half the effort.",
    name: 'Marcus Rivera',
    role: 'CEO, Apex Supplements',
  },
  {
    quote: "Other agencies showed us dashboards. Lenn showed us profit. Our ROAS went from 2x to 5.8x because he actually understood the business, not just the platform.",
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
            Your competitors are spending more.<br />
            You need to spend <span className="accent-text">smarter.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-brand-cream/60 leading-relaxed mb-10">
            We combine ecommerce strategy, performance marketing, and AI automation to help brands grow revenue without burning through budget. No fluff. No vanity metrics. Just the systems that compound.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
              Get Your Growth Plan
            </Link>
            <Link href="/services" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps border border-brand-cream/30 text-brand-cream hover:border-brand-cream transition-all duration-300">
              See How It Works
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
            tag="What We Do"
            title={<>Three engines. One <span className="accent-text">growth system.</span></>}
            description="Most agencies do one thing. We built an integrated stack — ecommerce, marketing, and AI — because the brands that win aren't optimizing in silos."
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
            title={<>From audit to <span className="accent-text">acceleration.</span></>}
            description="We don't start with tactics. We start with understanding your business — then build the systems that move the numbers that matter."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Deep-Dive Audit',
                desc: 'We tear apart your current funnel, ad accounts, and operations. You get a brutally honest assessment of where money is leaking — and where the biggest opportunities are hiding.',
              },
              {
                step: '02',
                title: 'Build the Machine',
                desc: 'We design and launch the systems — optimized campaigns, automation workflows, AI integrations — that turn your growth from manual labor into a repeatable engine.',
              },
              {
                step: '03',
                title: 'Compound & Scale',
                desc: 'Every month, we test, optimize, and expand what works. The goal isn\'t just growth — it\'s growth that gets easier and cheaper over time.',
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
            tag="Results"
            title={<>Don&apos;t take our word <span className="accent-text">for it.</span></>}
            description="Here's what happened when these brands stopped guessing and started building systems."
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
              Still scrolling? Let&apos;s just <span className="accent-text">talk.</span>
            </h2>
            <p className="text-brand-cream/50 max-w-xl mx-auto mb-8">
              30 minutes. No pitch deck. Just an honest look at your business and where the growth is. If we&apos;re not the right fit, we&apos;ll tell you.
            </p>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
              Book a Free Strategy Call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
