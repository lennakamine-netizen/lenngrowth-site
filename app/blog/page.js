import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Blog',
  description:
    'Insights on ecommerce growth, digital marketing, and AI automation. Practical strategies for content-first businesses.',
};

const posts = [
  {
    slug: '#',
    category: 'AI Automation',
    date: 'Coming Soon',
    title: '5 AI Tools That Save Your Ecommerce Team 20+ Hours Per Week',
    excerpt:
      'A practical guide to the AI tools we use with clients to automate customer support, content creation, inventory management, and more.',
    readTime: '8 min read',
  },
  {
    slug: '#',
    category: 'Ecommerce',
    date: 'Coming Soon',
    title: 'The Product Page Formula That Converts at 4%+',
    excerpt:
      'The exact product page structure, copy framework, and social proof placement that consistently drives above-average conversion rates.',
    readTime: '6 min read',
  },
  {
    slug: '#',
    category: 'Marketing',
    date: 'Coming Soon',
    title: 'Why Your Meta Ads ROAS Is Stuck (And How to Fix It)',
    excerpt:
      'The 3 most common reasons ecommerce brands plateau on Meta ads and the data-driven framework we use to break through.',
    readTime: '7 min read',
  },
  {
    slug: '#',
    category: 'AI Automation',
    date: 'Coming Soon',
    title: 'How to Build an AI-Powered Email Marketing System',
    excerpt:
      'Setting up automated email flows with AI-generated content, smart segmentation, and predictive send times.',
    readTime: '10 min read',
  },
  {
    slug: '#',
    category: 'Growth Strategy',
    date: 'Coming Soon',
    title: 'From $0 to $50K/mo: A DTC Launch Playbook',
    excerpt:
      'The strategy we use to launch new DTC brands — from pre-launch list building to profitable paid acquisition in under 90 days.',
    readTime: '12 min read',
  },
  {
    slug: '#',
    category: 'Ecommerce',
    date: 'Coming Soon',
    title: 'The Abandoned Cart Recovery System That Recovers 30%+ of Lost Sales',
    excerpt:
      'Most brands leave money on the table with basic cart recovery. Here is the multi-channel system that improves recovery rates.',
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
            Growth <span className="accent-text">insights.</span>
          </h1>
          <p className="text-base text-brand-cream/60 leading-relaxed max-w-2xl mx-auto">
            Practical strategies and insights on ecommerce, marketing, and AI automation. Written for people who build things.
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
              {/* Amber top bar */}
              <div className="h-0.5 bg-brand-amber" />

              <div className="p-7">
                <div className="flex items-center justify-between mb-4">
                  <span className="badge-amber">
                    {post.category}
                  </span>
                  <span className="font-mono text-[10px] text-brand-stone">{post.date}</span>
                </div>

                <h2 className="font-display text-h2 mb-3 text-brand-charcoal group-hover:text-brand-amber transition-colors leading-snug">
                  <Link href={post.slug}>{post.title}</Link>
                </h2>

                <p className="text-sm text-brand-stone leading-relaxed mb-5">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-brand-stone">{post.readTime}</span>
                  <Link href={post.slug} className="btn-link">
                    Read
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Coming soon note */}
        <div className="mt-12 bg-brand-amber/5 border border-brand-amber/20 rounded-card p-6 text-center max-w-2xl mx-auto">
          <p className="text-sm text-brand-stone">
            <strong className="text-brand-amber">Blog launching soon.</strong> These are placeholder posts. Replace them with real content to start driving organic traffic.
          </p>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-brand-charcoal">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-brand-cream mb-4">
            Get growth tips in your <span className="accent-text">inbox.</span>
          </h2>
          <p className="text-brand-cream/50 mb-8 text-sm">
            Weekly insights on ecommerce, marketing, and AI — curated for founders and growth leaders.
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
