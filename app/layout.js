import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  metadataBase: new URL('https://lenngrowth.com'),
  title: {
    default: 'LennGrowth | AI-Powered Ecommerce & Marketing Growth',
    template: '%s | LennGrowth',
  },
  description:
    'Scale your business with AI-powered ecommerce optimization, digital marketing, and automation. LennGrowth helps brands grow smarter and faster.',
  keywords: [
    'ecommerce growth',
    'AI automation',
    'digital marketing',
    'ecommerce optimization',
    'marketing automation',
    'AI marketing',
    'growth strategy',
    'conversion optimization',
  ],
  authors: [{ name: 'Lenn Akamine' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://lenngrowth.com',
    siteName: 'LennGrowth',
    title: 'LennGrowth | AI-Powered Ecommerce & Marketing Growth',
    description:
      'Scale your business with AI-powered ecommerce optimization, digital marketing, and automation.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'LennGrowth - AI-Powered Growth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LennGrowth | AI-Powered Ecommerce & Marketing Growth',
    description:
      'Scale your business with AI-powered ecommerce optimization, digital marketing, and automation.',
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
