import Tbc from '../components/ui/Tbc';

/**
 * The three core programmes. Every programme page uses the same layout
 * (app/programmes/[slug]/page.js), so a teacher who reads one can read
 * them all. Copy is word for word from the content doc.
 */
export const PROGRAMMES = [
  {
    slug: 'the-encounter',
    name: 'The Encounter',
    tagline: "One day that opens a conversation your young people won't forget.",
    summary:
      'One day that opens the conversation: a performance of Our Son, a live Q&A and a workshop.',
    priceFrom: '£3,000',
    enquiry: 'the-encounter',
    seo: {
      title: 'The Encounter · One-day theatre programme',
      description:
        'A performance of Our Son, a live Q&A and a workshop that opens the conversation about conflict and forgiveness. From £3,000.',
    },
    facts: [
      { label: 'Ages', value: '13 and up' },
      {
        label: 'Group size',
        value: (
          <>Up to <Tbc>number</Tbc> young people for the performance, 30 in the workshop</>
        ),
      },
      { label: 'Duration', value: 'One school day' },
      { label: 'Format', value: 'Delivered in your school, hall or venue' },
      {
        label: 'Curriculum',
        value: 'Links to RSHE (relationships, conflict, knife crime) and AQA Drama (live theatre)',
      },
      { label: 'Price from', value: '£3,000' },
    ],
    whatChanges: [
      "Young people leave having seen, in a story that isn't theirs, the patterns they recognise from their own lives: pride, silence, a father and son who can't say what they mean. They leave with a question they keep asking, and staff leave with a way into conversations that usually stall.",
    ],
    howTitle: 'How the day runs',
    how: [
      {
        title: 'Performance of Our Son',
        body: (
          <>
            <Tbc>running time</Tbc>, performed live by professional actors.
          </>
        ),
      },
      {
        title: 'Live Q&A',
        body: 'With Jermaine and the cast, where young people ask what they actually want to ask.',
      },
      {
        title: 'Workshop',
        body: (
          <>
            <Tbc>length</Tbc>, using drama and spoken word to explore conflict, pride and forgiveness, and
            introducing STEPS.
          </>
        ),
      },
      {
        title: 'Staff briefing',
        body: 'With a short follow-up resource for tutor time or PSHE.',
      },
    ],
    howNote: null,
    proofQuote: 'markPrince',
    caseStudy: 'our-son-st-gabriels',
  },
  {
    slug: 'the-programme',
    name: 'The Programme',
    tagline: 'Six sessions that turn a powerful moment into a practised habit.',
    summary:
      'Six sessions with a core group of up to 15 young people, built around STEPS, our tool for the moment conflict happens. It ends with a spoken word showcase, where young people perform their own work to staff, families and invited guests.',
    priceFrom: '£5,000',
    enquiry: 'the-programme',
    seo: {
      title: 'The Programme · Six-session STEPS programme',
      description:
        'Six sessions with a core group, built around STEPS and ending in a spoken word showcase for staff and families. From £5,000.',
    },
    facts: [
      { label: 'Ages', value: '13 and up' },
      { label: 'Group size', value: 'A core group of up to 15 young people' },
      {
        label: 'Duration',
        value: (
          <>Six sessions of <Tbc>90 minutes</Tbc>, weekly or fortnightly</>
        ),
      },
      {
        label: 'Format',
        value:
          'Ends with a spoken word showcase. Delivered in your setting. Suitable for mainstream and alternative provision',
      },
      { label: 'Price from', value: '£5,000' },
    ],
    whatChanges: [
      'A group of young people learn to recognise conflict building, name what sits underneath it, and choose a response that keeps their future intact. Settings can expect to see changes in attendance, behaviour and the way young people talk about harm. We measure those changes with you.',
    ],
    howTitle: 'How it runs',
    how: [
      { title: 'Belonging', body: 'Building trust, setting expectations, and introducing the story of Our Son.' },
      { title: 'Pride and pressure', body: 'What we protect, and what it costs us.' },
      {
        title: 'The Seven Levels',
        body: 'A map of how bitterness grows, from a small hurt to serious harm, with a way off at every level.',
      },
      { title: 'STEPS in practice', body: 'Rehearsing the second before the reaction, through drama.' },
      { title: 'Voice', body: 'Young people write and rehearse their own spoken word.' },
      {
        title: 'Showcase',
        body: 'Young people perform their spoken word to staff, families and invited guests, then look back at what has changed.',
      },
    ],
    howNote:
      'Each session follows a clear structure with recap, modelling, practice and reflection. Resources are scaffolded and SEND-aware.',
    proofQuote: 'greenwichAchieved',
    caseStudy: 'what-we-carry',
  },
  {
    slug: 'the-full-framework',
    name: 'The Full Framework',
    tagline: 'From performance to premiere: a journey that changes a culture, not just a class.',
    summary:
      'The complete journey: a whole-school performance, workshops, spoken word, a short film made by your young people, and a premiere where they perform live for families and community.',
    priceFrom: '£9,000',
    enquiry: 'the-full-framework',
    seo: {
      title: 'The Full Framework · Performance to premiere',
      description:
        'A whole-school performance, workshops, spoken word and a film made by young people, premiered to families. From £9,000.',
    },
    facts: [
      { label: 'Ages', value: '13 and up' },
      {
        label: 'Group size',
        value: 'Whole school or year group for the performance, plus a core group of up to 15',
      },
      { label: 'Duration', value: <Tbc>One term</Tbc> },
      {
        label: 'Format',
        value: 'Includes a 3 to 5 minute film made by your young people, a premiere and a staff session',
      },
      { label: 'Extra group', value: 'Second core group £4,000' },
      { label: 'Price from', value: '£9,000' },
    ],
    whatChanges: [
      'The Full Framework gives a school or community a shared language for conflict and a public moment that proves change is possible. Young people move from audience to authors. Families and staff see them differently, and they begin to see themselves differently too.',
    ],
    howTitle: 'How it runs',
    how: [
      {
        title: 'The play',
        body: 'A performance of Our Son for the whole school or year group, with a Q&A. After school the same day, a staff session on restorative language and STEPS.',
      },
      {
        title: 'The workshops',
        body: 'Sessions 1 to 4 with a core group of up to 15 young people: STEPS, the Seven Levels and drama. Each young person writes their own spoken word piece, and those pieces become the heart of the film.',
      },
      {
        title: 'The film',
        body: 'In sessions 5 and 6 the young people film their own 3 to 5 minute short, built around their spoken word, in front of and behind the camera, with a professional camera operator. Jermaine edits the film.',
      },
      {
        title: 'The premiere',
        body: 'An evening at the school for families, staff, governors and community partners. The young people perform their spoken word live, then screen the film and take questions.',
      },
      {
        title: 'Passing it on',
        body: 'After the premiere, the core group lead an assembly or tutor session, so what they’ve learned reaches others.',
      },
    ],
    included: [
      'The performance and Q&A',
      'The staff session',
      'Six sessions with the core group, including spoken word writing and two filming sessions',
      'A 3 to 5 minute film, edited by Jermaine',
      'The premiere, with live spoken word',
      'A three-year licence for the school to use the film in tutor time, PSHE, assemblies and induction',
      'An end-of-programme impact report',
    ],
    extraSections: [
      {
        title: 'Choosing the core group',
        body: 'We choose the group with your pastoral team, using attendance, behaviour and wellbeing information. We also include steady pupils and natural leaders. That makes the group stronger, and it means the work is never seen as being for “difficult” pupils.',
      },
      {
        title: 'Safeguarding in the film',
        body: 'Young people are never asked to tell their own trauma on camera: the film uses fiction, characters and composite stories. Filming happens only with written parental consent and your designated safeguarding lead’s agreement on how the film is used. Young people who can’t appear on screen take on production roles. Before we begin, we agree with you how any disclosures will be handled, and young people with personal experience of violence are given a choice about taking part.',
      },
    ],
    howNote: null,
    proofQuote: 'jonGuymerShort',
    caseStudy: 'kiyan-prince-foundation',
  },
];

export function getProgramme(slug) {
  return PROGRAMMES.find((p) => p.slug === slug);
}
