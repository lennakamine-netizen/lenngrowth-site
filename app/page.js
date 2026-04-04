import Link from 'next/link';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    icon: '01',
    title: 'Ecommerce Growth',
    description:
      'I help online stores sell more — better product pages, smoother checkouts, and retention systems that bring customers back.',
    features: [
      'Store setup & optimization',
      'Conversion improvements',
      'Product page copywriting',
      'Cart recovery & retention',
    ],
    href: '/services#ecommerce',
  },
  {
    icon: '02',
    title: 'Digital Marketing',
    description:
      'Paid ads, SEO, email — the channels that actually drive revenue for small businesses. I set them up and keep them running.',
    features: [
      'Paid ads (Meta, Google)',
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
      'Simple automations that save you time — AI-powered customer support, content workflows, and reporting you don\'t have to do manually.',
    features: [
      'AI customer support',
      'Marketing automation',
      'Analytics & reporting',
      'Custom tool setup',
    ],
    href: '/services#ai',
  },
];

const stats = [
  { value: '3x', label: 'Average revenue growth' },
  { value: '60%', label: 'Less time on manual tasks' },
  { value: '40+', label: 'Brands helped' },
  { value: '$2M+', label: 'Ad spend managed' },
];

const testimonials = [
  {
    quote: "Lenn helped us go from $45K to $128K per month. He was patient, thorough, and never oversold us on anything.",
    name: 'Sarah Chen',
    role: 'Founder, Bloom Beauty Co.',
  },
  {
    quote: "The automation he set up saved us 20+ hours a week. It wasn't flashy — it just worked. That's what mattered.",
    name: 'Marcus Rivera',
    role: 'CEO, Apex Supplements',
  },
  {
    quote: "He's the first marketing person who actually listened before proposing anything. Our ROAS went from 2x to 5.8x.",
    name: 'Emily Tran',
    role: 'Head of Growth, Nomad Gear',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-28 lg:pt-40">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-tag mb-4 block">
            Ecommerce &middot; Marketing &middot; AI
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-[56px] leading-[1.12] mb-6 text-brand-charcoal">
            Helping small businesses grow online — <span className="accent-text">honestly.</span>
          </h1>

          <p className="max-w-xl mx-auto text-brand-stone leading-relaxed mb-10">
            I&apos;m Lenn. I help business owners figure out what&apos;s working, fix what isn&apos;t, and build simple systems that grow revenue over time. No hype, no jargon.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/contact" className="btn-primary">
              Let&apos;s Chat
            </Link>
            <Link href="/services" className="btn-outline">
              See What I Do
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding py-12">
        <div className="max-w-4xl mx-auto">
          <div className="card-soft p-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-3xl text-brand-warm mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-brand-stone">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            tag="What I Do"
            title={<>Three ways I can <span className="accent-text">help.</span></>}
            description="Most of my clients need some mix of these. We figure out the right combination together."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-brand-creamDark">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            tag="How It Works"
            title={<>Simple process, no <span className="accent-text">surprises.</span></>}
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'We Talk',
                desc: 'You tell me about your business. I ask a lot of questions. We figure out where the real opportunities are — and whether I\'m the right person to help.',
              },
              {
                step: '02',
                title: 'I Get to Work',
                desc: 'I put together a plan, we agree on priorities, and I start building. You\'ll see what I\'m doing and why at every step.',
              },
              {
                step: '03',
                title: 'We Improve Together',
                desc: 'I track what\'s working, adjust what isn\'t, and keep things moving. Growth takes time — I\'m in it with you for the long haul.',
              },
            ].map((item, i) => (
              <div key={i} className="card p-8">
                <span className="text-xs text-brand-stone mb-3 block">Step {item.step}</span>
                <h3 className="font-display text-h2 mb-3 text-brand-charcoal">{item.title}</h3>
                <p className="text-sm text-brand-stone leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            tag="Kind Words"
            title={<>From people I&apos;ve <span className="accent-text">worked with.</span></>}
          />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card p-8">
                <p className="text-brand-charcoal text-sm leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <div className="font-sans font-medium text-sm text-brand-charcoal">{t.name}</div>
                  <div className="text-xs text-brand-stone">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-creamDark">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-brand-charcoal mb-4">
            Not sure where to start?
          </h2>
          <p className="text-brand-stone mb-8">
            That&apos;s okay. Most people aren&apos;t. Let&apos;s have a quick conversation and I&apos;ll give you my honest take on what would help most.
          </p>
          <Link href="/contact" className="btn-primary">
            Book a Free Call
          </Link>
        </div>
      </section>
    </>
  );
}
