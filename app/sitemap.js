import { PROGRAMMES } from '../lib/programmes';
import { CASE_STUDIES } from '../lib/case-studies';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://learn2livelegacy.org';

export default function sitemap() {
  const now = new Date();
  const paths = [
    ['', 1.0],
    ['/about', 0.8],
    ['/programmes', 0.9],
    ...PROGRAMMES.map((p) => [`/programmes/${p.slug}`, 0.9]),
    ['/our-son', 0.8],
    ['/my-name-is-trudy-ann', 0.6],
    ['/training', 0.7],
    ['/speaking', 0.7],
    ['/impact', 0.8],
    ...CASE_STUDIES.map((c) => [`/impact/${c.slug}`, 0.6]),
    ['/partner-with-us', 0.8],
    ['/book', 0.9],
    ['/safeguarding-and-faqs', 0.5],
    ['/privacy', 0.3],
  ];
  return paths.map(([path, priority]) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority,
  }));
}
