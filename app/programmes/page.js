import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import CtaBand from '../../components/ui/CtaBand';
import { PROGRAMMES } from '../../lib/programmes';
import s from '../inner.module.css';

export const metadata = {
  title: 'Programmes for schools · Learn 2 Live Legacy',
  description:
    'The Encounter, The Programme and The Full Framework: theatre-led programmes on conflict, identity and forgiveness for ages 13 and up.',
  alternates: { canonical: '/programmes' },
};

const COMPARE = [
  {
    label: 'Best for',
    values: [
      'Opening the conversation with a year group',
      'Changing habits in a core group',
      'Changing culture across a school or community',
    ],
  },
  { label: 'Length', values: ['One day', 'Six sessions', 'Six sessions, plus the performance and premiere'] },
  {
    label: 'Includes',
    values: [
      'Performance of Our Son, Q&A, workshop',
      'STEPS, the Seven Levels, drama and spoken word',
      'Everything in The Programme, plus a whole-school performance, a film made by young people and a staff session',
    ],
  },
  {
    label: 'Public moment',
    values: ['Q&A with the audience', 'A spoken word showcase', 'A film premiere with live spoken word'],
  },
  { label: 'Price from', values: PROGRAMMES.map((p) => p.priceFrom) },
];

const ALSO = [
  { title: 'A second core group for The Full Framework', price: '£4,000' },
  { title: 'A Year 6 to Year 7 transition programme for primary schools, for up to 30 pupils', price: '£3,000 per school' },
  {
    title: 'A speaking tour for trusts, with up to two assemblies and a staff session in each school',
    price: '£750 per school, or £550 each when two nearby schools share a day',
  },
  { title: 'Independent external evaluation', price: 'Priced on request' },
];

const STEPS = [
  ['Stop', 'Notice what’s happening in your body before you act.'],
  ['Think', 'Ask what will happen next if you react.'],
  ['Examine', 'Look at what’s really hurting underneath the anger.'],
  ['Put it down', 'Choose not to carry the harm forward.'],
  ['Start again', 'Take the next step as the person you want to be.'],
];

export default function ProgrammesPage() {
  return (
    <>
      <PageHeader
        note="The Forgiveness Framework"
        landscape
        photo="/images/our-son/our-son-stage-wide.jpg"
        title={<span className="text-accent">Programmes</span>}
        lede="Every Learn 2 Live Legacy programme starts from the same place: young people already carry more than we see. Our work gives them a story to see it in, a language to talk about it, and a practised choice for the moment conflict happens."
      >
        <Link href="/book" className="btn-primary">Book a programme</Link>
        <a href="#compare" className="btn-ghost">Compare the programmes</a>
      </PageHeader>

      <section className="section" id="compare" aria-labelledby="compare-title">
        <div className="container">
          <div className="section-head">
            <h2 id="compare-title" className="display-lg">Choose the depth that fits your setting</h2>
            <p>
              Each programme can be adapted for mainstream schools, alternative provision, pupil referral units,
              youth services and community groups.
            </p>
          </div>

          <div className={s.tableWrap} tabIndex={0} role="region" aria-labelledby="compare-title">
            <table className={`${s.table} ${s.stackTable}`}>
              <caption className="sr-only">The three programmes compared</caption>
              <thead>
                <tr>
                  <td />
                  {PROGRAMMES.map((p) => (
                    <th key={p.slug} scope="col">
                      <Link href={`/programmes/${p.slug}`} className="inline-link">{p.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.label} className={row.label === 'Price from' ? s.priceRow : undefined}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={i} data-label={PROGRAMMES[i].name}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.note}>
            Not sure which fits? <Link href="/book?enquiry=not-sure" className="inline-link">Talk to us</Link> and
            we&apos;ll recommend one honestly, even if it&apos;s the smallest.
          </p>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="also-title">
        <div className="container">
          <div className={s.block}>
            <h2 id="also-title" className="display-md">Also available</h2>
            <ul className={s.rows}>
              {ALSO.map((a) => (
                <li key={a.title} className={s.row}>
                  <span className={s.rowBody}>{a.title}</span>
                  <span className={s.rowPrice} style={{ marginTop: 0 }}>{a.price}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.block}>
            <h2 className="display-md">For youth clubs, churches and community groups: spoken word on its own</h2>
            <p className={s.muted}>Two shorter offers, with no performance of Our Son.</p>
            <ul className={s.rows} style={{ marginTop: 20 }}>
              <li className={s.row}>
                <span className={s.rowTitle}>Spoken word showcase</span>
                <div>
                  <p className={s.rowBody}>
                    For young people who already have work, or who write it with their own youth workers. Jermaine
                    runs a coaching and rehearsal session, then hosts the showcase evening: he opens with his own
                    piece, introduces each young person and closes with a reflection. Certificates included.
                  </p>
                  <p className={s.rowPrice}>£1,350</p>
                </div>
              </li>
              <li className={s.row}>
                <span className={s.rowTitle}>Write and perform</span>
                <div>
                  <p className={s.rowBody}>
                    Three sessions take young people from a blank page to a finished spoken word piece, exploring
                    identity, pride, conflict and who they want to become, followed by the hosted showcase evening.
                  </p>
                  <p className={s.rowPrice}>£2,500</p>
                </div>
              </li>
            </ul>
            <p className={s.note}>
              You provide the venue, a microphone and the audience, and handle consent for the young people
              performing and for any photography.
            </p>
          </div>

          <div className={s.block} id="steps-coaching">
            <h2 className="display-md">
              Coming in the summer term 2027: STEPS Coaching
            </h2>
            <div className="prose">
              <p>
                A seven-week, coaching-led programme for small groups, with no stage and no audience: one week for
                each of the Seven Levels. Each weekly session pairs coaching and reflection on that Level and on
                STEPS with active storytelling, communication and drama, and young people hear from others with
                lived experience.
              </p>
              <p>
                Built for settings where trust needs time: alternative provision, youth services, and young people
                who aren’t ready to be seen. Settings that want to go deeper can extend it to 12 weeks, with five
                more sessions on putting STEPS into practice and each young person telling their own story.
              </p>
            </div>
            <div className="btn-row" style={{ marginTop: 24 }}>
              <Link href="/book?enquiry=steps-coaching#enquiry" className="btn-ghost">
                Register your interest in STEPS Coaching
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <div className="section-head">
            <h2 id="steps-title" className="display-lg">At the heart of every programme: STEPS</h2>
            <p className="text-lg">
              When conflict hits, there is a second before the reaction. STEPS gives young people and staff a shared
              language for that second.
            </p>
          </div>
          <ol className={s.steps}>
            {STEPS.map(([title, body]) => (
              <li key={title} className={s.step}>
                <span className={s.rowTitle}>{title}</span>
                <span className={s.rowBody}>{body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Bring the work to your young people."
        text="Tell us about your setting and we'll recommend the programme that fits, with dates and a clear plan."
      >
        <Link href="/book" className="btn-primary">Book a programme</Link>
      </CtaBand>
    </>
  );
}
