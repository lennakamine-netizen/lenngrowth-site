import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  metadataBase: new URL('https://lenngrowth.com'),
  title: {
    default: 'LennGrowth | Automation, Ecommerce & Marketing for Small Business',
    template: '%s | LennGrowth',
  },
  description:
    'Automation, ecommerce strategy, and digital marketing to help small businesses save time and sell more online.',
  keywords: [
    'business automation',
    'marketing automation',
    'marketing automation',
    'ecommerce growth',
    'ecommerce optimization',
    'digital marketing',
    'growth strategy',
    'conversion optimization',
    'SEO strategy',
    'small business automation',
  ],
  authors: [{ name: 'Lenn Akamine' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lenngrowth.com',
    siteName: 'LennGrowth',
    title: 'LennGrowth | Automation, Ecommerce & Marketing for Small Business',
    description:
      'Automation, ecommerce strategy, and digital marketing to help small businesses save time and sell more online.',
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
    title: 'LennGrowth | Automation, Ecommerce & Marketing for Small Business',
    description:
      'Automation, ecommerce strategy, and digital marketing for small businesses.',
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
