import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Blog',
  description:
    'No fluff, no filler. Tactical insights on ecommerce growth, paid acquisition, SEO, and AI automation for brands that want to move faster.',
};

const posts = [
  {
    slug: '#',
    category: 'AI Automation',
    date: 'Coming Soon',
    title: 'The 5 AI Tools That Replaced Half Our Client\'s Team (In a Good Way)',
    excerpt:
      'These aren\'t gimmicks. These are the specific tools we deploy with clients to automate support, content, inventory, and reporting — saving 20+ hours a week.',
    readTime: '8 min read',
  },
  {
    slug: '#',
    category: 'Ecommerce',
    date: 'Coming Soon',
    title: 'Your Product Pages Are Losing You Money. Here\'s the Fix.',
    excerpt:
      'The exact structure, copy framework, and trust signal placement that consistently pushes product pages past 4% conversion. Tested across 30+ stores.',
    readTime: '6 min read',
  },
  {
    slug: '#',
    category: 'Marketing',
    date: 'Coming Soon',
    title: 'Your ROAS Is Stuck at 2x. Here\'s What\'s Actually Wrong.',
    excerpt:
      'It\'s probably not your targeting. The 3 real reasons ecommerce brands plateau on Meta ads — and the framework we use to break through every time.',
    readTime: '7 min read',
  },
  {
    slug: '#',
    category: 'AI Automation',
    date: 'Coming Soon',
    title: 'How We Built a $40K/Month Email Machine Using AI',
    excerpt:
      'The full playbook: AI-generated content, predictive send times, behavioral segmentation. One client went from $2K to $40K/month in email revenue in 90 days.',
    readTime: '10 min read',
  },
  {
    slug: '#',
    category: 'Growth Strategy',
    date: 'Coming Soon',
    title: 'Zero to $50K/Month: The DTC Launch Playbook We Actually Use',
    excerpt:
      'Not theory. This is the exact sequence — pre-launch list, content engine, paid acquisition, retention loops — we use to take brands from nothing to profitable.',
    readTime: '12 min read',
  },
  {
    slug: '#',
    category: 'Ecommerce',
    date: 'Coming Soon',
    title: 'We Recovered 34% of Abandoned Carts. Most Brands Recover 5%.',
    excerpt:
      'Basic "you left something behind" emails don\'t cut it anymore. Here\'s the multi-channel, AI-personalized recovery system that actually brings people back.',
    readTime: '9 min read',
  },
];

const categories = ['All', 'AI Automation', 'Ecommerce', 'Marketing', 'Growth Strategy'];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-charcoal text-brand-cream section-padding pt-28 lg:pt-40">
        <div className="max-w-4xl mx-auto text-center">
          <span className="section-tag mb-6 block">Blog</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] mb-6 text-brand-cream">
            Tactics that work. Not takes that <span className="accent-text">trend.</span>
          </h1>
          <p className="text-base text-brand-cream/60 leading-relaxed max-w-2xl mx-auto">
            Everything here is something we&apos;ve actually done with a real client. No roundup posts. No thought leadership for the sake of it. Just the playbooks.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pt-12 mb-12">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-btn text-xs font-sans font-medium uppercase tracking-caps transition-all duration-200 ${
                cat === 'All'
                  ? 'bg-brand-amber/10 text-brand-amber border border-brand-amber/30'
                  : 'text-brand-stone hover:text-brand-charcoal border border-brand-stone/20 hover:border-brand-charcoal/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <article key={i} className="card overflow-hidden group hover:shadow-sm transition-all duration-300">
              <div className="h-0.5 bg-brand-amber" />
              <div className="p-7">
                <div className="flex items-center justify-between mb-4">
                  <span className="badge-amber">{post.category}</span>
                  <span className="font-mono text-[10px] text-brand-stone">{post.date}</span>
                </div>
                <h2 className="font-display text-h2 mb-3 text-brand-charcoal group-hover:text-brand-amber transition-colors leading-snug">
                  <Link href={post.slug}>{post.title}</Link>
                </h2>
                <p className="text-sm text-brand-stone leading-relaxed mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-brand-stone">{post.readTime}</span>
                  <Link href={post.slug} className="btn-link">
                    Read <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 bg-brand-amber/5 border border-brand-amber/20 rounded-card p-6 text-center max-w-2xl mx-auto">
          <p className="text-sm text-brand-stone">
            <strong className="text-brand-amber">Blog launching soon.</strong> These are previews of upcoming posts. Subscribe below to get notified when they go live.
          </p>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-brand-charcoal">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-brand-cream mb-4">
            Get the playbooks before they&apos;re <span className="accent-text">published.</span>
          </h2>
          <p className="text-brand-cream/50 mb-8 text-sm">
            One email per week. Real tactics, real numbers, zero filler. Read by founders and growth leads who don&apos;t have time for fluff.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 px-4 py-3 rounded-btn bg-brand-charcoalMid border border-white/10 text-brand-cream placeholder-brand-cream/30 focus:outline-none focus:border-brand-amber/50 focus:ring-1 focus:ring-brand-amber/50 text-sm font-sans"
            />
            <button type="submit" className="inline-flex items-center justify-center px-6 py-3 rounded-btn font-sans font-medium text-xs uppercase tracking-caps bg-brand-amber text-white hover:bg-brand-amberLight transition-all duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </form>
          <p className="font-mono text-[10px] text-brand-cream/30 mt-3 uppercase tracking-caps">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </>
  );
}
