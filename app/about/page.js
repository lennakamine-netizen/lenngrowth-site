import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'About',
  description:
    'Meet Lenn Akamine — the growth strategist who combines marketing instinct with AI precision to help ecommerce brands scale without the chaos.',
};

const values = [
  {
    number: '01',
    title: 'Revenue Over Vanity',
    desc: "Impressions don't pay rent. We track the numbers that matter — revenue, profit margin, customer lifetime value — and ignore the ones that just look good on a slide deck.",
  },
  {
    number: '02',
    title: 'AI as Leverage',
    desc: "AI isn't a buzzword here. It's how we help lean teams punch above their weight — automating the 80% of work that's repetitive so humans can focus on the 20% that's creative.",
  },
  {
    number: '03',
    title: 'Uncomfortable Honesty',
    desc: "If your ad creative is bad, I'll tell you. If your pricing is wrong, I'll tell you. You're paying for results, not for someone to agree with you.",
  },
  {
    number: '04',
    title: 'Velocity Matters',
    desc: "Strategy without speed is just a document. We ship fast, learn fast, and optimize in real-time. You'll see results in weeks — not after a 90-day \"onboarding phase.\"",
  },
];

const timeline = [
  {
    period: 'The Foundation',
    title: 'Deep in the Trenches',
    desc: 'Years spent inside ad accounts, analytics dashboards, and ecommerce backends. Not managing from above — actually building campaigns, writing copy, and optimizing funnels across dozens of industries.',
  },
  {
    period: 'The Shift',
    title: 'AI Changed Everything',
    desc: 'Saw early that AI would separate the businesses that scale from the ones that stall. Went deep on automation, machine learning, and AI-powered marketing before it was trendy.',
  },
  {
    period: 'Now',
    title: 'LennGrowth',
    desc: 'Brought it all together — the marketing instinct, the technical chops, and the AI leverage — into one practice designed to help brands grow faster with less friction.',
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
                I&apos;m Lenn. I help brands stop <span className="accent-text">guessing.</span>
              </h1>
              <p className="text-base text-brand-cream/70 leading-relaxed mb-4">
                Most growth teams are stuck in a loop: launch something, hope it works, panic when it doesn&apos;t, try again. I break that cycle.
              </p>
              <p className="text-sm text-brand-cream/50 leading-relaxed mb-4">
                I sit at the intersection of <strong className="text-brand-cream">ecommerce</strong>, <strong className="text-brand-cream">performance marketing</strong>, and <strong className="text-brand-cream">AI automation</strong> — which means I see the full picture. Not just your ads. Not just your store. The entire system and how it fits together.
              </p>
              <p className="text-sm text-brand-cream/50 leading-relaxed mb-8">
                The result? Growth that&apos;s predictable, scalable, and doesn&apos;t require you to burn out your team to sustain it.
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
            tag="The Path"
            title={<>Built by doing, not <span className="accent-text">watching.</span></>}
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
            tag="Principles"
            title={<>What you&apos;re signing up <span className="accent-text">for.</span></>}
            description="These aren't values on a wall. They're how every project actually runs."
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
            Enough about me. Let&apos;s talk about <span className="accent-text">you.</span>
          </h2>
          <p className="text-brand-cream/50 mb-8">
            Tell me where you&apos;re stuck. I&apos;ll tell you what I&apos;d do about it. No obligation, no pitch — just a conversation.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300">
            Start the Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
