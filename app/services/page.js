import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Services',
  description:
    'Ecommerce growth, digital marketing, and AI automation for small businesses. Simple, honest, effective.',
};

const serviceDetails = [
  {
    id: 'ecommerce',
    number: '01',
    title: 'Ecommerce Growth',
    tagline: 'Helping your store convert better',
    description:
      "If you're getting visitors but not enough sales, there's usually a few specific things holding you back. I'll find them and fix them — product pages, checkout flow, post-purchase experience.",
    capabilities: [
      {
        name: 'Store Setup & Strategy',
        desc: 'Whether you\'re starting fresh or rethinking what you have, I\'ll help you build a store that makes sense for your customers.',
      },
      {
        name: 'Conversion Optimization',
        desc: 'Small, tested changes to your product pages and checkout that add up over time. No guesswork — we use real data.',
      },
      {
        name: 'Product Page Copy',
        desc: 'Clear, honest copy that helps people understand why your product is right for them.',
      },
      {
        name: 'Retention',
        desc: 'Cart recovery emails, post-purchase follow-ups, and loyalty programs. Getting the second sale is always easier than the first.',
      },
    ],
  },
  {
    id: 'marketing',
    number: '02',
    title: 'Digital Marketing',
    tagline: 'Getting the right people to your site',
    description:
      "Good marketing doesn't have to be complicated. I help you figure out which channels make sense for your business, set them up properly, and keep improving them over time.",
    capabilities: [
      {
        name: 'Paid Ads',
        desc: 'Meta, Google, or wherever your customers are. I focus on return, not reach — every dollar should earn its keep.',
      },
      {
        name: 'SEO & Content',
        desc: 'Content that helps people find you when they\'re searching for what you sell. It takes time, but it compounds.',
      },
      {
        name: 'Email & SMS',
        desc: 'Automated emails that welcome, educate, and sell — without being annoying. Your list is probably more valuable than you think.',
      },
      {
        name: 'Social Media',
        desc: 'A realistic social strategy based on what you can actually maintain. Better to do one channel well than three channels poorly.',
      },
    ],
  },
  {
    id: 'ai',
    number: '03',
    title: 'AI Automation',
    tagline: 'Freeing up your time for the work that matters',
    description:
      "You don't need a team of ten to run like one. I set up simple AI tools and automations that handle the repetitive stuff — so you can spend your time on the things only you can do.",
    capabilities: [
      {
        name: 'Customer Support',
        desc: 'A chatbot that actually sounds like your brand. Handles common questions instantly so you can focus on the tricky ones.',
      },
      {
        name: 'Marketing Automation',
        desc: 'Workflows that send the right email, at the right time, to the right person — without you touching a button.',
      },
      {
        name: 'Reporting & Analytics',
        desc: 'Dashboards that show you what matters. No more digging through spreadsheets to figure out how the business is doing.',
      },
      {
        name: 'Custom Tools',
        desc: 'If there\'s something specific slowing you down, I can probably build a tool for it. Let\'s talk about what you need.',
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-28 lg:pt-40">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-tag mb-4 block">Services</span>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.12] mb-6 text-brand-charcoal">
            Here&apos;s how I can <span className="accent-text">help.</span>
          </h1>
          <p className="text-brand-stone leading-relaxed max-w-xl mx-auto">
            Every business is different. Most of my clients need some combination of these — we figure out what makes sense for you together.
          </p>
        </div>
      </section>

      {/* Service Details */}
      {serviceDetails.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section-padding ${index % 2 === 0 ? 'bg-brand-creamDark' : ''}`}
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div>
                <span className="text-xs text-brand-stone mb-3 block">{service.number}</span>
                <h2 className="font-display text-3xl sm:text-4xl mb-2 text-brand-charcoal">{service.title}</h2>
                <p className="font-sans text-sm font-medium text-brand-warm mb-4">{service.tagline}</p>
                <p className="text-brand-stone leading-relaxed mb-8 text-sm">{service.description}</p>
                <Link href="/contact" className="btn-primary">
                  Let&apos;s Talk About This
                </Link>
              </div>

              <div className="space-y-4">
                {service.capabilities.map((cap, i) => (
                  <div key={i} className="card p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-brand-sage/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-brand-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-sans font-medium text-sm mb-1 text-brand-charcoal">{cap.name}</h4>
                        <p className="text-sm text-brand-stone leading-relaxed">{cap.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-brand-charcoal mb-4">
            Not sure what you need?
          </h2>
          <p className="text-brand-stone mb-8">
            That&apos;s totally fine. Let&apos;s have a conversation and I&apos;ll tell you what I think would actually help — no pressure to commit to anything.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/contact" className="btn-primary">Get in Touch</Link>
            <Link href="/portfolio" className="btn-outline">See Past Work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
