import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'About',
  description:
    'Meet Lenn — a growth strategist who helps small businesses grow online with automation, ecommerce strategy, and marketing.',
};

const values = [
  {
    number: '01',
    title: 'Right Fit Matters',
    desc: "Not every business needs the same thing. I'd rather scope something small that works than sell a big package that doesn't.",
  },
  {
    number: '02',
    title: 'Keep It Simple',
    desc: "Complicated doesn't mean better. I look for the simplest approach that gets results — then we build from there.",
  },
  {
    number: '03',
    title: 'Show the Work',
    desc: "You'll always know what I'm doing and why. No mystery, no black boxes. If something isn't working, we talk about it.",
  },
  {
    number: '04',
    title: 'Move Quickly',
    desc: "I don't believe in months of planning before doing anything. We start with small wins and build momentum from there.",
  },
];

const timeline = [
  {
    period: 'Early Days',
    title: 'Learning by Doing',
    desc: 'Spent years inside ad accounts, analytics tools, and ecommerce platforms. Not managing — doing. Running campaigns, writing copy, fixing funnels, across all kinds of businesses.',
  },
  {
    period: 'The Shift',
    title: 'Discovering Automation',
    desc: 'Started using automation tools early on and realized they could save small businesses an incredible amount of time. Went deep on it and figured out what actually works vs. what\'s just hype.',
  },
  {
    period: 'Now',
    title: 'LennGrowth',
    desc: 'Brought it all together — the marketing knowledge, the hands-on experience, and the automation tools — to help small businesses grow without needing a big team or a big budget.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-28 lg:pt-40">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="section-tag mb-4 block">About</span>
              <h1 className="font-display text-4xl sm:text-5xl leading-tight mb-6 text-brand-charcoal">
                Hey, I&apos;m <span className="accent-text">Lenn.</span>
              </h1>
              <p className="text-brand-charcoal leading-relaxed mb-4">
                I help small business owners grow their online presence. Nothing more complicated than that.
              </p>
              <p className="text-sm text-brand-stone leading-relaxed mb-4">
                I work at the intersection of ecommerce, marketing, and automation — which basically means I help you sell more stuff online, get more people to your site, and automate the things that eat up your day.
              </p>
              <p className="text-sm text-brand-stone leading-relaxed mb-8">
                I&apos;m not an agency. It&apos;s just me, working directly with you. That means you get my full attention, not an account manager reading from a script.
              </p>
              <div className="flex gap-3">
                <Link href="/contact" className="btn-primary">Work With Me</Link>
                <Link
                  href="https://linkedin.com/in/lenn-a-growth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  LinkedIn
                </Link>
              </div>
            </div>

            {/* Photo placeholder */}
            <div className="card-soft aspect-square max-w-sm mx-auto lg:mx-0 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-28 h-28 rounded-full bg-brand-warm/10 flex items-center justify-center mx-auto mb-4">
                  <span className="font-display text-3xl text-brand-warm">LA</span>
                </div>
                <p className="text-xs text-brand-stone">Your photo here</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="section-padding bg-brand-creamDark">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            tag="My Path"
            title={<>How I got <span className="accent-text">here.</span></>}
          />
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-brand-warm flex-shrink-0 mt-2" />
                  {i < timeline.length - 1 && (
                    <div className="w-px h-full bg-brand-warm/20 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <span className="text-xs text-brand-stone">{item.period}</span>
                  <h3 className="font-display text-h2 mt-1 mb-2 text-brand-charcoal">{item.title}</h3>
                  <p className="text-sm text-brand-stone leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            tag="How I Work"
            title={<>A few things you should <span className="accent-text">know.</span></>}
          />
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="card p-8">
                <span className="text-xs text-brand-stone mb-3 block">{v.number}</span>
                <h3 className="font-display text-h2 mb-2 text-brand-charcoal">{v.title}</h3>
                <p className="text-sm text-brand-stone leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-brand-creamDark">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-brand-charcoal mb-4">
            Want to work together?
          </h2>
          <p className="text-brand-stone mb-8">
            I&apos;d love to hear about what you&apos;re building. Even if you&apos;re not sure what you need yet — that&apos;s a fine place to start.
          </p>
          <Link href="/contact" className="btn-primary">
            Let&apos;s Talk
          </Link>
        </div>
      </section>
    </>
  );
}
