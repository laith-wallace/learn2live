import Tbc from '../components/ui/Tbc';

/**
 * Case studies, one page each under /impact/<slug>, all on one template:
 * headline, at a glance, challenge, what we did, what changed,
 * in their words, call to action.
 *
 * Young people are never named in full or identifiable without written
 * consent from them and their parent or carer.
 */
export const SETTINGS = [
  { value: 'schools', label: 'Schools' },
  { value: 'local-authorities', label: 'Local authorities' },
  { value: 'events', label: 'Events and conferences' },
  { value: 'staff-training', label: 'Staff training' },
];

export const CASE_STUDIES = [
  {
    slug: 'what-we-carry',
    title: 'What We Carry: Royal Borough of Greenwich',
    setting: 'local-authorities',
    settingLabel: 'Local authority',
    headline: 'From “I was tricked into coming” to “Can we have more sessions in the summer?”',
    atAGlance: [
      'Commissioned by the Royal Borough of Greenwich through the VRU Critical Incident Fund',
      'Young people bereaved by the loss of a peer to violence',
      'Four weekly sessions',
      'Six young people took part',
      '2026',
    ],
    challenge:
      'After the death of a young person to violence, Greenwich Council wanted to give his friends a safe, structured space to process grief, guilt and identity, and a route back towards trust and self-control. Several of the group had not chosen to be there.',
    whatWeDid:
      'What We Carry was testimony-led and entirely spoken, with nothing asked of the young people on paper. Each session opened with a game that set a ground rule, then a true story from Jermaine’s own life, then guided conversation. Over four weeks the group built their own three rules: practise what you preach; be a real one; and know the difference between how things seem and how they really are. In the final session, Jermaine told the story of his own son. Without being led there, the group connected it to the friend they had lost.',
    whatChanged:
      'In the first session, one young person said he had been tricked into attending. By the fourth, the group was asking for the sessions to continue through the summer holidays. Between sessions, two young people phoned staff to check what time they were being picked up. The one young person who attended every session introduced a newcomer to the group in his own words: “You can tell him your story. He’s trustworthy.”',
    quotes: ['greenwichReminding', 'greenwichAchieved'],
    honestNote:
      'This was a small group of six, and attendance varied for reasons outside the young people’s control. The evidence is behavioural and qualitative, not statistical. It shows what four sessions could build, and it is the case for a longer programme, not the end of one.',
    pending: null,
    cta: [
      { label: 'See The Programme', href: '/programmes/the-programme' },
      { label: 'Partner with us', href: '/partner-with-us' },
    ],
  },
  {
    slug: 'restoration-revolution',
    title: 'The Restoration Revolution: artist in residence and keynote',
    setting: 'events',
    settingLabel: 'Event and conference',
    headline: 'A national gathering on justice reform, closed with why forgiveness belongs at the centre',
    image: {
      src: '/images/jermaine-restoration-revolution-portrait.jpg',
      width: 750,
      height: 1125,
      alt: 'Jermaine Wong speaking into a microphone during his keynote at The Restoration Revolution in London',
      credit: 'Photo: Becky Wood for SHiFT',
    },
    atAGlance: [
      'Convened by Oasis and SHiFT',
      'Judges, police, practitioners and people with lived experience',
      'Artist in residence and keynote speaker',
      '2026',
    ],
    challenge: null,
    whatWeDid:
      'At The Restoration Revolution, a national gathering on justice reform convened by Oasis and SHiFT, Jermaine was artist in residence and keynote speaker. His London keynote brought together interaction, testimony and poetry, and closed with why forgiveness belongs at the centre of how we respond to harm.',
    whatChanged: null,
    quotes: ['amyLudlow'],
    honestNote: null,
    pending: <Tbc>Add audience size if SHiFT can confirm it</Tbc>,
    cta: [
      { label: 'See Speaking', href: '/speaking' },
      { label: 'Invite Jermaine to speak', href: '/book?enquiry=speaking' },
    ],
  },
  {
    slug: 'oasis-hope-hack',
    title: 'Oasis Hope Hack: artist in residence',
    setting: 'events',
    settingLabel: 'Event and conference',
    headline: 'A day of workshops, closed with a poem written in the room',
    atAGlance: ['Convened by Steve Chalke', 'Artist in residence', <Tbc key="y">year</Tbc>],
    challenge: null,
    whatWeDid:
      'At Oasis’s Hope Hack, convened by Steve Chalke, Jermaine was artist in residence. He joined the workshops throughout the day and closed the event with a reflective poem that drew together what participants had shared.',
    whatChanged: null,
    quotes: [],
    honestNote: null,
    pending: (
      <Tbc>
        Add: year, location, audience, a line from the poem if you wish, and feedback from the organisers, with
        permission. Confirm with Oasis that the Hope Hack can be named
      </Tbc>
    ),
    cta: [
      { label: 'See Speaking', href: '/speaking' },
      { label: 'Invite Jermaine to speak', href: '/book?enquiry=speaking' },
    ],
  },
  {
    slug: 'kiyan-prince-foundation',
    title: 'Kiyan Prince Foundation: Summer Camp, Lea Valley Academy and Mark Prince’s gym',
    setting: 'schools',
    settingLabel: 'Schools and youth settings',
    headline: 'Three pieces of work with the Kiyan Prince Foundation, using drama, spoken word and lived experience',
    atAGlance: [
      'Delivered with the Kiyan Prince Foundation',
      'A talk at the Foundation’s Summer Camp',
      'Sessions at Lea Valley Academy and at Mark Prince’s gym',
      <Tbc key="d">ages, numbers and dates</Tbc>,
    ],
    challenge: null,
    whatWeDid:
      'Jermaine has worked with the Kiyan Prince Foundation on three occasions. He gave a talk to young people at the Foundation’s Summer Camp, drawing on his own lived experience to encourage them to reflect on their choices. In partnership with the Foundation, he also delivered two sessions: one with students at Lea Valley Academy and one with young people at Mark Prince’s gym. These used drama and spoken word to explore conflict, pride and the choice before retaliation.',
    whatChanged: null,
    quotes: ['jonGuymerLong'],
    honestNote: null,
    pending: <Tbc>Add ages, numbers, dates and a photo</Tbc>,
    cta: [
      { label: 'See The Full Framework', href: '/programmes/the-full-framework' },
      { label: 'Book a programme', href: '/book' },
    ],
  },
  {
    slug: 'our-son-st-gabriels',
    title: 'Our Son at St Gabriel’s College',
    setting: 'schools',
    settingLabel: 'School',
    headline: 'A performance of Our Son for students, followed by a Q&A with Jermaine',
    atAGlance: ['Performance of Our Son', 'Q&A with Jermaine', <Tbc key="y">year groups, audience size, date</Tbc>],
    challenge: null,
    whatWeDid:
      'A performance of Our Son for students at St Gabriel’s College, followed by a Q&A with Jermaine.',
    whatChanged: null,
    quotes: [],
    honestNote: null,
    pending: <Tbc>Add: year groups, audience size, date, a teacher quote and a student quote, with permission</Tbc>,
    cta: [
      { label: 'See The Encounter', href: '/programmes/the-encounter' },
      { label: 'Book a performance', href: '/book?enquiry=our-son' },
    ],
  },
  {
    slug: 'our-son-london-south-bank-university',
    title: 'Our Son at London South Bank University',
    setting: 'events',
    settingLabel: 'University event',
    headline: 'A performance of Our Son, followed by a conversation about fatherhood, forgiveness and serious youth violence',
    atAGlance: ['Performance of Our Son', 'Followed by a conversation', <Tbc key="a">audience size, date, partner</Tbc>],
    challenge: null,
    whatWeDid: (
      <>
        A performance of Our Son at London South Bank University for <Tbc>audience: students, practitioners,
        community</Tbc>, followed by a conversation about fatherhood, forgiveness and serious youth violence.
      </>
    ),
    whatChanged: null,
    quotes: [],
    honestNote: null,
    pending: <Tbc>Add: audience size, date, partner, feedback, with permission</Tbc>,
    cta: [
      { label: 'About Our Son', href: '/our-son' },
      { label: 'Book a performance', href: '/book?enquiry=our-son' },
    ],
  },
];

export function getCaseStudy(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
