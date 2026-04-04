import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'About',
  description:
    'Meet Lenn Akamine — growth strategist combining marketing expertise with AI automation to help brands build durable online presence.',
};

const values = [
  {
    number: '01',
    title: 'Results Over Vanity Metrics',
    desc: "We optimize for revenue, profit, and sustainable growth — not impressions or vanity numbers that don't move the business forward.",
  },
  {
    number: '02',
    title: 'AI-First Thinking',
    desc: 'Every strategy considers how AI can amplify results. Not as a gimmick, but as a force multiplier for your operations.',
  },
  {
    number: '03',
    title: 'Radical Transparency',
    desc: "You always know what's working, what isn't, and where your budget goes. No black boxes, no jargon.",
  },
  {
    number: '04',
    title: 'Speed to Impact',
    desc: "We focus on high-leverage actions first. You'll see real results in weeks, not quarters.",
  },
];

const timeline = [
  {
    period: 'The Foundation',
    title: 'Marketing & Growth',
    desc: 'Built a deep foundation in digital marketing — from paid acquisition and SEO to email marketing and conversion optimization across multiple industries.',
  },
  {
    period: 'The Evolution',
    title: 'AI & Automation',
    desc: 'Recognized early that AI would transform how businesses grow. Dove deep into automation, machine learning applications, and AI-powered marketing tools.',
  },
  {
    period: 'Now',
    title: 'LennGrowth',
    desc: 'Combined both worlds into a full-stack growth practice that helps brands scale using the best of human strategy and AI-powered execution.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-charcoal text-brand-cream section-padding pt-28 lg:pt-40">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="section-tag mb-6 block">About</span>
              <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-6 text-brand-cream">
                Hi, I&apos;m <span className="accent-text">Lenn.</span>
              </h1>
              <p className="text-base text-brand-cream/70 leading-relaxed mb-4">
                I&apos;m a growth strategist at the intersection of <strong className="text-brand-cream">marketing</strong>, <strong className="text-brand-cream">ecommerce</strong>, and <strong className="text-brand-cream">AI automation</strong>.
              </p>
              <p className="text-sm text-brand-cream/50 leading-relaxed mb-4">
                I help brands stop guessing and start growing — by building systems that combine proven marketing strategies with AI tools. The result is faster growth, less busywork, and marketing that actually scales.
              </p>
              <p className="text-sm text-brand-cream/50 leading-relaxed mb-8">
                Whether you need to launch an ecommerce brand, automate your marketing operations, or build AI-powered workflows that save your team hours every week — I&apos;ve got you.
              </p>
              <div className="flex gap-4">
                <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
                  Work With Me
                </Link>
                <Link
                  href="https://linkedin.com/in/lenn-a-growth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps border border-brand-cream/30 text-brand-cream hover:border-brand-cream transition-all duration-300"
                >
                  LinkedIn
                </Link>
              </div>
            </div>

            {/* Photo placeholder */}
            <div className="card-dark aspect-square max-w-md mx-auto lg:mx-0 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 rounded-full bg-brand-amber/10 flex items-center justify-center mx-auto mb-4">
                  <span className="font-display text-4xl text-brand-amber">LA</span>
                </div>
                <p className="text-xs text-brand-cream/30 font-mono uppercase tracking-caps">Add your photo here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            tag="Journey"
            title={<>How I got <span className="accent-text">here.</span></>}
          />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-brand-amber flex-shrink-0 mt-2" />
                  {i < timeline.length - 1 && (
                    <div className="w-px h-full bg-brand-amber/20 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <span className="font-mono text-[10px] uppercase tracking-caps text-brand-amber">
                    {item.period}
                  </span>
                  <h3 className="font-display text-h2 mt-1 mb-2 text-brand-charcoal">{item.title}</h3>
                  <p className="text-sm text-brand-stone leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-brand-creamDark">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Values"
            title={<>How I <span className="accent-text">work.</span></>}
            description="Principles that guide every engagement and every decision."
          />

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-brand-cream rounded-card p-8">
                <span className="font-mono text-[10px] uppercase tracking-caps text-brand-amber mb-4 block">
                  {v.number}
                </span>
                <h3 className="font-display text-h2 mb-2 text-brand-charcoal">{v.title}</h3>
                <p className="text-sm text-brand-stone leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-charcoal">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-brand-cream mb-4">
            Let&apos;s build something <span className="accent-text">lasting.</span>
          </h2>
          <p className="text-brand-cream/50 mb-8">
            Ready to scale your business with a partner who understands both the marketing and the technology?
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
            Start the Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
