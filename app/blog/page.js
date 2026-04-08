import Link from 'next/link';

export const metadata = {
  title: 'Blog',
  description:
    'Practical tips on ecommerce, marketing, and automation for small business owners. Written by someone who actually does this stuff.',
};

const posts = [
  {
    slug: '#',
    category: 'Automation',
    date: 'Coming Soon',
    title: '5 Automation Tools That Actually Save Time (Not Just Sound Cool)',
    excerpt:
      'The specific tools I set up for clients to handle support, content, inventory, and reporting. Practical stuff, not hype.',
    readTime: '8 min',
  },
  {
    slug: '#',
    category: 'Ecommerce',
    date: 'Coming Soon',
    title: 'A Simple Product Page That Converts at 4%+',
    excerpt:
      'The structure and copy approach that consistently works. Nothing revolutionary — just clear, tested, effective.',
    readTime: '6 min',
  },
  {
    slug: '#',
    category: 'Marketing',
    date: 'Coming Soon',
    title: 'Why Your Ads Aren\'t Working (It\'s Probably Not Targeting)',
    excerpt:
      'The three most common reasons I see when ecommerce ads stall — and what to do about each one.',
    readTime: '7 min',
  },
  {
    slug: '#',
    category: 'Automation',
    date: 'Coming Soon',
    title: 'Setting Up Email Automation (Step by Step)',
    excerpt:
      'How I help clients build email flows with automated content, smart segmentation, and timing. The full walkthrough.',
    readTime: '10 min',
  },
  {
    slug: '#',
    category: 'Strategy',
    date: 'Coming Soon',
    title: 'Starting an Online Store? Here\'s What I\'d Do First.',
    excerpt:
      'The order of operations I follow when launching a new ecommerce brand from scratch. Priorities matter.',
    readTime: '12 min',
  },
  {
    slug: '#',
    category: 'Ecommerce',
    date: 'Coming Soon',
    title: 'Cart Recovery That Goes Beyond "You Forgot Something"',
    excerpt:
      'The basic email isn\'t enough anymore. Here\'s what a proper recovery system looks like.',
    readTime: '9 min',
  },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding pt-28 lg:pt-40">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-tag mb-4 block">Blog</span>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.12] mb-6 text-brand-charcoal">
            Things I&apos;ve learned <span className="accent-text">along the way.</span>
          </h1>
          <p className="text-brand-stone leading-relaxed max-w-xl mx-auto">
            Practical tips on ecommerce, marketing, and automation. Written for busy people who just want to know what works.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <article key={i} className="card overflow-hidden group hover:shadow-sm transition-all duration-300">
              <div className="p-7">
                <div className="flex items-center justify-between mb-4">
                  <span className="badge-warm">{post.category}</span>
                  <span className="text-xs text-brand-stone">{post.date}</span>
                </div>
                <h2 className="font-display text-h2 mb-3 text-brand-charcoal group-hover:text-brand-warm transition-colors leading-snug">
                  <Link href={post.slug}>{post.title}</Link>
                </h2>
                <p className="text-sm text-brand-stone leading-relaxed mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-brand-stone">{post.readTime}</span>
                  <Link href={post.slug} className="btn-link">
                    Read <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 bg-brand-warm/5 border border-brand-warm/15 rounded-card p-6 text-center max-w-2xl mx-auto">
          <p className="text-sm text-brand-stone">
            <strong className="text-brand-warm">Coming soon.</strong> I&apos;m writing these now. Subscribe below if you want to know when they go live.
          </p>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-brand-creamDark">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl text-brand-charcoal mb-4">
            Want these in your inbox?
          </h2>
          <p className="text-brand-stone mb-8 text-sm">
            One email a week. Short, useful, and easy to unsubscribe from.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 px-4 py-3 rounded-btn bg-white border border-brand-stoneLight/30 text-brand-charcoal placeholder-brand-stone/50 focus:outline-none focus:border-brand-warm/50 focus:ring-1 focus:ring-brand-warm/50 text-sm font-sans"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
