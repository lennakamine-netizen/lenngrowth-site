import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  metadataBase: new URL('https://lenngrowth.com'),
  title: {
    default: 'LennGrowth | Ecommerce, Marketing & AI Growth Strategy',
    template: '%s | LennGrowth',
  },
  description:
    'We help content-first businesses build durable online presence through clear strategy and deliberate execution. No shortcuts — just compounding growth.',
  keywords: [
    'ecommerce growth',
    'AI automation',
    'digital marketing',
    'ecommerce optimization',
    'marketing automation',
    'AI marketing',
    'growth strategy',
    'conversion optimization',
    'SEO strategy',
  ],
  authors: [{ name: 'Lenn Akamine' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lenngrowth.com',
    siteName: 'LennGrowth',
    title: 'LennGrowth | Ecommerce, Marketing & AI Growth Strategy',
    description:
      'Clear strategy and deliberate execution for content-first businesses. Ecommerce, marketing, and AI automation.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'LennGrowth — Compounding Growth Strategy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LennGrowth | Ecommerce, Marketing & AI Growth Strategy',
    description:
      'Clear strategy and deliberate execution for content-first businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <Navbar />
        <main className="min-h-screen pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
