import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export const metadata = {
  title: 'Blog',
  description:
    'Insights on ecommerce growth, digital marketing, and AI automation. Learn strategies to scale your business smarter.',
};

const posts = [
  {
    slug: '#',
    category: 'AI Automation',
    date: 'Coming Soon',
    title: '5 AI Tools That Can Save Your Ecommerce Team 20+ Hours Per Week',
    excerpt:
      'A practical guide to the AI tools I use with clients to automate customer support, content creation, inventory management, and more.',
    readTime: '8 min read',
  },
  {
    slug: '#',
    category: 'Ecommerce',
    date: 'Coming Soon',
    title: 'The Product Page Formula That Converts at 4%+',
    excerpt:
      'I break down the exact product page structure, copy framework, and social proof placement that consistently drives above-average conversion rates.',
    readTime: '6 min read',
  },
  {
    slug: '#',
    category: 'Marketing',
    date: 'Coming Soon',
    title: 'Why Your Meta Ads ROAS Is Stuck (And How to Fix It)',
    excerpt:
      'The 3 most common reasons ecommerce brands plateau on Meta ads and the data-driven framework I use to break through.',
    readTime: '7 min read',
  },
  {
    slug: '#',
    category: 'AI Automation',
    date: 'Coming Soon',
    title: 'How to Build an AI-Powered Email Marketing System',
    excerpt:
      'Step-by-step guide to setting up automated email flows with AI-generated content, smart segmentation, and predictive send times.',
    readTime: '10 min read',
  },
  {
    slug: '#',
    category: 'Growth Strategy',
    date: 'Coming Soon',
    title: 'From $0 to $50K/mo: A DTC Launch Playbook',
    excerpt:
      'The exact strategy I use to launch new DTC brands — from pre-launch list building to profitable paid acquisition in under 90 days.',
    readTime: '12 min read',
  },
  {
    slug: '#',
    category: 'Ecommerce',
    date: 'Coming Soon',
    title: 'The Abandoned Cart Recovery System That Recovers 30%+ of Lost Sales',
    excerpt:
      'Most brands leave money on the table with basic cart recovery. Here is the multi-channel system that dramatically boosts recovery rates.',
    readTime: '9 min read',
  },
];

const categories = ['All', 'AI Automation', 'Ecommerce', 'Marketing', 'Growth Strategy'];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden section-padding pt-28 lg:pt-40 bg-grid">
        <div className="gradient-orb w-[400px] h-[400px] bg-brand-purple/15 -top-32 right-1/4" />
        <div className="relative max-w-4xl mx-auto text-center">
          <SectionHeading
            tag="Blog"
            title={<>Growth <span className="gradient-text">Insights</span></>}
            description="Actionable strategies and insights on ecommerce, marketing, and AI automation. No fluff, just what works."
          />
        </div>
      </section>

      {/* Category Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-12">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                cat === 'All'
                  ? 'bg-brand-accent/10 text-brand-accent border border-brand-accent/30'
                  : 'text-gray-500 hover:text-gray-300 border border-white/[0.06] hover:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <article key={i} className="glass-card overflow-hidden group hover:bg-white/[0.05] transition-all duration-300">
              {/* Gradient top bar */}
              <div className="h-1 bg-gradient-to-r from-brand-accent to-brand-purple" />

              <div className="p-7">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-600">{post.date}</span>
                </div>

                <h2 className="text-lg font-semibold mb-3 group-hover:text-brand-accentLight transition-colors leading-snug">
                  <Link href={post.slug}>{post.title}</Link>
                </h2>

                <p className="text-sm text-gray-400 leading-relaxed mb-5">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">{post.readTime}</span>
                  <Link
                    href={post.slug}
                    className="text-sm font-medium text-brand-accent hover:text-brand-accentLight transition-colors inline-flex items-center gap-1"
                  >
                    Read
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Coming soon note */}
        <div className="mt-12 bg-brand-accent/5 border border-brand-accent/20 rounded-xl p-6 text-center max-w-2xl mx-auto">
          <p className="text-sm text-gray-400">
            <strong className="text-brand-accent">Blog launching soon.</strong> These are placeholder posts. Replace them with real content to start driving organic traffic and building authority.
          </p>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-brand-deeper">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Get Growth Tips in Your <span className="gradient-text">Inbox</span>
          </h2>
          <p className="text-gray-400 mb-8">
            Weekly insights on ecommerce, marketing, and AI — curated for founders and growth leaders.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 text-sm"
            />
            <button type="submit" className="btn-primary whitespace-nowrap px-6">
              Subscribe
            </button>
          </form>
          <p className="text-xs text-gray-600 mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </>
  );
}
