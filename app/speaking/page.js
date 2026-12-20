import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import Quote from '../../components/ui/Quote';
import CaseStudyCard from '../../components/ui/CaseStudyCard';
import LogoStrip from '../../components/ui/LogoStrip';
import CtaBand from '../../components/ui/CtaBand';
import Tbc from '../../components/ui/Tbc';
import { getCaseStudy } from '../../lib/case-studies';
import { QUOTES } from '../../lib/quotes';
import s from '../inner.module.css';

export const metadata = {
  title: 'Jermaine Wong · Keynote speaker',
  description:
    'Keynotes, residencies and guest sessions on forgiveness, youth violence and the power of story, for schools, conferences and charities.',
  alternates: { canonical: '/speaking' },
};

const EDUCATION = [
  [
    'The story before the statistic',
    'How theatre, film and spoken word reach young people that policy can’t, and what that means for every classroom. For INSET days, trust conferences and education leadership events.',
  ],
  [
    'Calm, consistent, restorative',
    <>
      A keynote for staff on responding to conflict without escalation, introducing STEPS as a whole-school language.
      It can open a full training day. <Link href="/training" className="inline-link">See Training</Link>
    </>,
  ],
  [
    'Assemblies and youth events',
    'A spoken word-led talk for young people on pride, pressure and the choice before the reaction.',
  ],
];

const CONFERENCES = [
  [
    'Forgiveness is not weakness',
    'Why forgiveness is the most practical violence-prevention tool we are not using, and what it looks like in a classroom, a family and a city. For justice, policing, local authority and violence reduction audiences.',
  ],
  [
    'Residencies',
    'For gatherings that run over several days, Jermaine works as artist in residence. He responds to the room in poetry and performance, and designs reflective moments that help participants carry what they’ve heard into action.',
  ],
  [
    'What do you do when…?',
    'Faith, grief and forgiveness when prayers aren’t answered the way we hoped. For churches, faith gatherings and pastoral teams.',
  ],
];

function TalkList({ items }) {
  return (
    <ul className={s.rows}>
      {items.map(([title, body]) => (
        <li key={title} className={s.row}>
          <h3 className={s.rowTitle}>{title}</h3>
          <p className={s.rowBody}>{body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function SpeakingPage() {
  const bookHref = '/book?enquiry=speaking#enquiry';
  return (
    <>
      <PageHeader
        title="Jermaine Wong, speaker"
        lede="Jermaine speaks with the authority of a father, the craft of a playwright and the clarity of an educator. His talks move people, and then they leave them with something to do."
      >
        <Link href={bookHref} className="btn-primary">Invite Jermaine to speak</Link>
      </PageHeader>

      <section className="section" aria-labelledby="recent-title">
        <div className={`container ${s.withAside}`}>
          <div>
            <p className={s.note} style={{ marginTop: 0, marginBottom: 32 }}>
              <Tbc>Short showreel video, 1 to 2 minutes</Tbc>
            </p>
            <h2 id="recent-title" className="display-lg" style={{ marginBottom: 28 }}>Recently</h2>
            <div className={s.quoteList}>
              <Quote {...QUOTES.steveChalkeLong} />
              <Quote {...QUOTES.jonGuymerShort} />
              <div>
                <h3 className="display-sm" style={{ marginBottom: 12 }}>
                  Artist in residence and keynote speaker, The Restoration Revolution (2026)
                </h3>
                <p className={s.muted} style={{ marginBottom: 24 }}>
                  Jermaine was artist in residence and gave a keynote at The Restoration Revolution, a national
                  gathering on justice reform convened by Oasis and SHiFT, which brought together judges, police,
                  practitioners and people with lived experience.
                </p>
                <Quote {...QUOTES.amyLudlow} size="sm" />
                <p style={{ marginTop: 16 }}>
                  <Link href="/impact/restoration-revolution" className="arrow-link">Read the case study</Link>
                </p>
              </div>
              <div>
                <h3 className="display-sm" style={{ marginBottom: 12 }}>
                  Artist in residence, Oasis Hope Hack (<Tbc>year</Tbc>)
                </h3>
                <p className={s.muted}>
                  At Oasis&apos;s Hope Hack, Jermaine was artist in residence. He took part in the day&apos;s workshops
                  and closed the event with a reflective poem written in response to what he had heard.{' '}
                  <Tbc>Confirm with Oasis that the Hope Hack can be named</Tbc>
                </p>
                <p style={{ marginTop: 16 }}>
                  <Link href="/impact/oasis-hope-hack" className="arrow-link">Read the case study</Link>
                </p>
              </div>
            </div>
          </div>
          <aside className={s.aside} aria-label="Invite Jermaine to speak">
            <div className={`${s.proof} ${s.bookBox}`}>
              <p className="display-sm">Invite Jermaine to speak</p>
              <p className={s.muted}>Keynote · Panel · Performance and talk · Sermon · Workshop</p>
              <Link href={bookHref} className="btn-primary">Invite Jermaine to speak</Link>
            </div>
            <CaseStudyCard study={getCaseStudy('restoration-revolution')} />
          </aside>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="edu-title">
        <div className="container">
          <div className={s.block}>
            <h2 id="edu-title" className="display-md">Keynotes for schools, colleges and education</h2>
            <TalkList items={EDUCATION} />
          </div>
          <div className={s.block}>
            <h2 className="display-md">Keynotes for conferences and events</h2>
            <TalkList items={CONFERENCES} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="formats-title">
        <div className="container">
          <div className={s.block}>
            <h2 id="formats-title" className="display-md">Formats</h2>
            <p className="text-lg text-muted">
              Keynote · Panel · Performance and talk (spoken word or extracts from Our Son) · Sermon · Workshop
            </p>
          </div>
          <div className={s.block}>
            <ul className={s.rows}>
              <li className={s.row}>
                <h3 className={s.rowTitle}>For trusts: the speaking tour</h3>
                <div>
                  <p className={s.rowBody}>
                    Up to two assemblies and a staff session in each school, so every school in a trust experiences
                    the work before deciding whether to commission a full programme.
                  </p>
                  <p className={s.rowPrice}>£750 per school, or £550 each when two nearby schools share a day</p>
                </div>
              </li>
              <li className={s.row}>
                <h3 className={s.rowTitle}>For charities and mentoring programmes: a guest lived-experience session</h3>
                <div>
                  <p className={s.rowBody}>
                    Already running a mentoring or youth programme? Jermaine can join it for one session of 60 to 90
                    minutes: his testimony, an interactive game or drama exercise, and an introduction to STEPS,
                    shaped around your programme’s themes. It gives your young people a powerful, credible voice at
                    the point in the programme where it matters most.
                  </p>
                  <p className={s.rowPrice}>£750 per session, including a planning call with your team</p>
                </div>
              </li>
            </ul>
          </div>
          <div className={s.block}>
            <LogoStrip title="Organisations Jermaine has worked and spoken with" />
          </div>
        </div>
      </section>

      <CtaBand title="Invite Jermaine to speak." text="Tell us about your event, your audience and the date.">
        <Link href={bookHref} className="btn-primary">Invite Jermaine to speak</Link>
      </CtaBand>
    </>
  );
}
