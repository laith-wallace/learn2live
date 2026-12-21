/** Site-wide details from the 20 December copy. */
export const SITE = {
  name: 'Learn 2 Live Legacy',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://learn2livelegacy.org',
  tagline:
    'Helping young people respond to harm with forgiveness instead of retaliation.',

  // Public contact details.
  email: 'fcpj.wong@gmail.com',
  phone: '07944 406115',
  location: 'Based in Peterborough, working across England',

  // Company details: confirm wording with the accountant.
  companyName: 'Final Call Production Theatre Company Ltd',
  companyNumber: '09781633',
  registeredAddress: '13 Freeland Park, Wareham Road, Lytchett House, Poole, BH16 6FA',

  // Promises made next to forms.
  bookResponseTime: 'two working days',
  partnerResponseTime: 'five working days',

  // Scheduling tool (Calendly or Acuity). Paste the public booking URL.
  schedulingUrl: null,

  // Our Son trailer on YouTube. Confirm this is the 60 to 90 second cut.
  trailerVideoId: 'moaDBwlF1r0',

  proposalPdf: null, // Proposal PDF: to be supplied (see DRAFT-AUDIT.md)
};

/** Site-wide details from the 20 December copy. */
export const NAV = [
  { label: 'About', href: '/about' },
  { label: 'Programmes', href: '/programmes' },
  {
    label: 'Theatre',
    children: [
      { label: 'Our Son', href: '/our-son', note: 'Our flagship play' },
      {
        label: 'My Name Is Trudy-Ann',
        href: '/my-name-is-trudy-ann',
        note: 'In development',
      },
    ],
  },
  { label: 'Training', href: '/training' },
  { label: 'Speaking', href: '/speaking' },
  { label: 'Impact', href: '/impact' },
  { label: 'Partner with us', href: '/partner-with-us' },
];

export const FOOTER_LINKS = [
  { label: 'Programmes', href: '/programmes' },
  { label: 'Our Son', href: '/our-son' },
  { label: 'My Name Is Trudy-Ann', href: '/my-name-is-trudy-ann' },
  { label: 'Training', href: '/training' },
  { label: 'Speaking', href: '/speaking' },
  { label: 'Impact', href: '/impact' },
  { label: 'Partner with us', href: '/partner-with-us' },
  { label: 'Book', href: '/book' },
  { label: 'Safeguarding and FAQs', href: '/safeguarding-and-faqs' },
  { label: 'Privacy', href: '/privacy' },
];

/** Site-wide details from the 20 December copy. */
export const PARTNER_LOGOS = [
  { name: 'Oasis', href: 'https://www.oasisuk.org', logo: null },
  {
    name: 'SHiFT',
    href: 'https://shiftuk.org',
    logo: { src: '/logos/shift.png', width: 600, height: 346 },
  },
  {
    name: 'Kiyan Prince Foundation',
    href: 'https://www.kiyanprincefoundation.org',
    logo: { src: '/logos/kiyan-prince-foundation.png', width: 600, height: 182 },
  },
];
