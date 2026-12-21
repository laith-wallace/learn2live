import { Playfair_Display, Inter } from 'next/font/google';
import { SITE } from '../lib/site';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://learn2livelegacy.org';

const TITLE = 'Learn 2 Live Legacy · Theatre, film and forgiveness';
const DESCRIPTION =
  'Theatre, film and spoken word programmes that help young people respond to harm with forgiveness instead of retaliation. Book for your school.';

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: TITLE,
    template: '%s',
  },
  description: DESCRIPTION,
  applicationName: 'Learn 2 Live Legacy',
  authors: [{ name: 'Jermaine Wong', url: BASE_URL + '/about' }],
  creator: 'Jermaine Wong',
  publisher: 'Learn 2 Live Legacy',
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: BASE_URL,
    siteName: 'Learn 2 Live Legacy',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport = {
  themeColor: '#0A0A0A',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

// Structured data: one JSON-LD graph so entities cross-reference cleanly.
// Brand architecture: Learn 2 Live Legacy (org) -> programmes -> Our Son (play),
// delivered through Final Call Productions.
const programme = (slug, name, description) => ({
  '@type': 'EducationalOccupationalProgram',
  '@id': `${BASE_URL}/#${slug}`,
  name,
  description,
  url: `${BASE_URL}/programmes/${slug}`,
  provider: { '@id': `${BASE_URL}/#organization` },
  audience: { '@type': 'EducationalAudience', educationalRole: 'Young people aged 13 and up' },
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'Learn 2 Live Legacy',
      url: BASE_URL,
      logo: { '@type': 'ImageObject', url: `${BASE_URL}/icon.png` },
      description: DESCRIPTION,
      founder: { '@id': `${BASE_URL}/#jermaine-wong` },
      parentOrganization: {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#final-call-productions`,
        name: SITE.companyName,
        alternateName: 'Final Call Productions',
      },
      areaServed: { '@type': 'Country', name: 'England' },
      knowsAbout: ['Forgiveness', 'Serious youth violence prevention', 'Applied theatre', 'Spoken word'],
    },
    {
      '@type': 'Person',
      '@id': `${BASE_URL}/#jermaine-wong`,
      name: 'Jermaine Wong',
      jobTitle: 'Founder, playwright and Creative Director of Final Call Productions',
      description:
        'Playwright, filmmaker, spoken word artist and QTS-qualified drama teacher with nearly 30 years in inner-city secondary education.',
      url: `${BASE_URL}/about`,
      worksFor: { '@id': `${BASE_URL}/#organization` },
      image: `${BASE_URL}/images/jermaine-restoration-revolution-portrait.jpg`,
    },
    {
      '@type': 'CreativeWork',
      '@id': `${BASE_URL}/#our-son`,
      name: 'Our Son',
      genre: 'Theatre',
      description: 'A play about fathers, sons, and the truth that waits between them.',
      author: { '@id': `${BASE_URL}/#jermaine-wong` },
      producer: { '@id': `${BASE_URL}/#final-call-productions` },
      url: `${BASE_URL}/our-son`,
    },
    {
      '@type': 'CreativeWork',
      '@id': `${BASE_URL}/#my-name-is-trudy-ann`,
      name: 'My Name Is Trudy-Ann',
      genre: 'Theatre',
      description: 'A play about grooming, harm and finding your voice. A new play by Jermaine Wong, in development.',
      author: { '@id': `${BASE_URL}/#jermaine-wong` },
      creativeWorkStatus: 'In development',
      url: `${BASE_URL}/my-name-is-trudy-ann`,
    },
    {
      '@type': 'Service',
      '@id': `${BASE_URL}/#the-encounter`,
      name: 'The Encounter',
      serviceType: 'Public speaking',
      provider: { '@id': `${BASE_URL}/#jermaine-wong` },
      url: `${BASE_URL}/programmes/the-encounter`,
    },
    programme('the-programme', 'The Programme', 'Six sessions with a core group of up to 15 young people, built around STEPS, ending with a spoken word showcase.'),
    programme('the-full-framework', 'The Full Framework', 'A whole-school performance, workshops, spoken word, a short film made by young people, and a premiere.'),
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: BASE_URL,
      name: 'Learn 2 Live Legacy',
      publisher: { '@id': `${BASE_URL}/#organization` },
      inLanguage: 'en-GB',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-GB"
      className={`${playfair.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
