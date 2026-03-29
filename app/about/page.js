import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'About',
  description:
    'Meet Lenn Akamine — growth strategist combining marketing expertise with AI automation to help brands scale smarter.',
};

const values = [
  {
    icon: '🎯',
    title: 'Results Over Vanity Metrics',
    desc: "I don't optimize for impressions — I optimize for revenue, profit, and sustainable growth that actually moves your business forward.",
  },
  {
    icon: '🧠',
    title: 'AI-First Thinking',
    desc: 'Every strategy I build considers how AI can amplify results. Not as a gimmick, but as a genuine force multiplier for your operations.',
  },
  {
    icon: '🤝',
    title: 'Radical Transparency',
    desc: "You'll always know what's working, what isn't, and where your money is going. No black boxes, no jargon, no fluff.",
  },
  {
    icon: '⚡',
    title: 'Speed to Impact',
    desc: "I move fast and focus on high-leverage actions first. You'll see real results in weeks, not quarters.",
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
      <section className="relative overflow-hidden section-padding pt-28 lg:pt-40 bg-grid">
        <div className="gradient-orb w-[400px] h-[400px] bg-brand-accent/15 -top-32 -right-32" />
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-brand-accent border border-brand-accent/20 bg-brand-accent/5 mb-6">
                About
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
                Hi, I&apos;m <span className="gradient-text">Lenn</span>
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed mb-4">
                I&apos;m a growth strategist who sits at the intersection of <strong className="text-gray-200">marketing</strong>, <strong className="text-gray-200">ecommerce</strong>, and <strong className="text-gray-200">AI automation</strong>.
              </p>
              <p className="text-gray-400 leading-relaxed mb-4">
                I help brands stop guessing and start growing — by building systems that combine proven marketing strategies with cutting-edge AI tools. The result? Faster growth, less busywork, and marketing that actually scales.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                Whether you need to launch an ecommerce brand, automate your marketing operations, or build AI-powered workflows that save your team hours every week — I&apos;ve got you.
              </p>
              <div className="flex gap-4">
                <Link href="/contact" className="btn-primary">
                  Work With Me
                </Link>
                <Link
                  href="https://linkedin.com/in/lenn-a-growth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  LinkedIn
                </Link>
              </div>
            </div>

            {/* Photo placeholder */}
            <div className="glass-card aspect-square max-w-md mx-auto lg:mx-0 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-brand-accent/20 to-brand-purple/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl font-bold gradient-text">LA</span>
                </div>
                <p className="text-sm text-gray-500">Add your photo here</p>
                <p className="text-xs text-gray-600 mt-1">Replace with a professional headshot</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="section-padding bg-brand-deeper">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            tag="Journey"
            title={<>How I Got <span className="gradient-text">Here</span></>}
          />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-br from-brand-accent to-brand-purple flex-shrink-0 mt-2" />
                  {i < timeline.length - 1 && (
                    <div className="w-px h-full bg-gradient-to-b from-brand-accent/30 to-transparent mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
                    {item.period}
                  </span>
                  <h3 className="text-xl font-semibold mt-1 mb-2">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            tag="Values"
            title={<>How I <span className="gradient-text">Work</span></>}
            description="Principles that guide every engagement and every decision."
          />

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="glass-card p-8">
                <span className="text-2xl mb-4 block">{v.icon}</span>
                <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-deeper">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Let&apos;s Build Something <span className="gradient-text">Great</span>
          </h2>
          <p className="text-gray-400 mb-8">
            Ready to scale your business with a partner who gets both the marketing and the tech?
          </p>
          <Link href="/contact" className="btn-primary text-base px-10 py-4">
            Start the Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
