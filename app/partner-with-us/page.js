import PageHeader from '../../components/ui/PageHeader';
import Quote from '../../components/ui/Quote';
import LogoStrip from '../../components/ui/LogoStrip';
import Tbc, { orTbc } from '../../components/ui/Tbc';
import EnquiryForm from '../../components/forms/EnquiryForm';
import Link from 'next/link';
import { SITE } from '../../lib/site';
import { QUOTES } from '../../lib/quotes';
import s from '../inner.module.css';

export const metadata = {
  title: 'Partner with us · For commissioners and funders',
  description:
    'Work with us to bring forgiveness-centred violence prevention to your borough, trust or community, from pilot to borough rollout.',
  alternates: { canonical: '/partner-with-us' },
};

const MODEL = [
  ['Theatre encounter', 'Young people experience Our Son, live.'],
  ['Youth voice', 'Structured sessions built around STEPS and the Seven Levels.'],
  ['Creative response', 'Young people make their own spoken word, film or performance.'],
  ['Civic showcase', 'Their work is presented to families, staff and community leaders.'],
];

const WAYS = [
  ['Pilot', 'The Programme in one school or setting: up to 15 young people, six sessions, a spoken word showcase and an impact report', '£5,000'],
  ['School partnership', 'The Full Framework in one school: performance, workshops, spoken word, film, premiere, staff session and impact report', '£9,000'],
  ['Trust or cluster', 'The Full Framework in three or more schools, plus a speaking tour for every school in the trust', '£27,000'],
  ['Borough rollout', 'Multi-year delivery across a borough, with an independent evaluator and quarterly reporting', '£100,000'],
];

export default function PartnerPage() {
  return (
    <>
      <PageHeader
        title="We are not short of intervention. We are short of space."
        lede="Most responses to serious youth violence work on behaviour from the outside. Learn 2 Live Legacy works on what young people carry inside: the grief, pride and bitterness that so often come before harm. We are looking for partners to take that work from individual schools to whole boroughs."
        aside={
          <div className={s.proof}>
            <Quote {...QUOTES.steveChalkePartner} size="sm" />
          </div>
        }
      >
        <a href="#conversation" className="btn-primary">Start a conversation</a>
        <span className={s.muted} style={{ alignSelf: 'center' }}>
          Proposal (PDF): <Tbc>to be supplied</Tbc>
        </span>
      </PageHeader>

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <h2 id="who-title" className="display-md" style={{ marginBottom: 16 }}>Who we work with</h2>
          <p className="text-lg text-muted">
            Violence reduction units · Police and crime commissioners · Local authorities and community safety
            partnerships · Multi-academy trusts · Trusts, foundations and philanthropists · Corporate partners
          </p>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="model-title">
        <div className="container">
          <div className="section-head">
            <h2 id="model-title" className="display-lg">How the model works</h2>
          </div>
          <ol className={s.steps}>
            {MODEL.map(([t, b]) => (
              <li key={t} className={s.step}>
                <span className={s.rowTitle}>{t}</span>
                <span className={s.rowBody}>{b}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="fit-title">
        <div className="container container--narrow">
          <h2 id="fit-title" className="display-lg" style={{ marginBottom: 24 }}>How it fits your priorities</h2>
          <div className="prose text-lg">
            <p>
              The programme is built around early intervention and prevention. It works with young people before
              conflict escalates, and with those already affected by violence or bereavement. It reaches young people
              who don&apos;t engage with traditional services, and it gives schools and partners a shared, practical
              language for conflict.
            </p>
            <p>
              <Tbc>Before launch, add one sentence linking to the specific priorities of the plan you’re approaching</Tbc>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="ways-title">
        <div className="container">
          <div className="section-head">
            <h2 id="ways-title" className="display-lg">Ways to partner</h2>
          </div>
          <div className={s.tableWrap} tabIndex={0} role="region" aria-labelledby="ways-title">
            <table className={`${s.table} ${s.stackTable}`}>
              <caption className="sr-only">Partnership options and investment</caption>
              <thead>
                <tr>
                  <th scope="col">Partnership</th>
                  <th scope="col">What it covers</th>
                  <th scope="col">Investment from</th>
                </tr>
              </thead>
              <tbody>
                {WAYS.map(([name, covers, price]) => (
                  <tr key={name}>
                    <th scope="row" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{name}</th>
                    <td className={s.muted} data-label="What it covers">{covers}</td>
                    <td data-label="Investment from" className={s.priceCell} style={{ whiteSpace: 'nowrap' }}>
                      {price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className={s.rows} style={{ marginTop: 48 }}>
            <li className={s.row}>
              <h3 className={s.rowTitle}>Reach and depth</h3>
              <p className={s.rowBody}>
                In a typical secondary school, The Full Framework reaches around 800 people over three years: pupils
                at the performance, families at the premiere, staff, and new Year 7s who watch the film. That works
                out at under £12 per person reached, and £600 for each young person in the core group.{' '}
                <Tbc>Recalculate these figures once prices are final</Tbc>
              </p>
            </li>
            <li className={s.row}>
              <h3 className={s.rowTitle}>Funding together</h3>
              <p className={s.rowBody}>
                Where a programme is funded by a grant, the school, trust or local authority can apply as lead, with
                Learn 2 Live Legacy as delivery partner. We’re happy to help write the bid.
              </p>
            </li>
            <li className={s.row}>
              <h3 className={s.rowTitle}>Growing without losing quality</h3>
              <p className={s.rowBody}>
                Jermaine delivers core programmes personally. Wider rollouts are staged and supported by associate
                artists and trained staff, so quality never depends on one person being everywhere.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="evidence-title">
        <div className="container">
          <div className={s.cols}>
            <div>
              <h2 id="evidence-title" className="display-md" style={{ marginBottom: 20 }}>Evidence and accountability</h2>
              <div className="prose">
                <p>
                  We agree outcome measures with every partner at the start, and we report against them honestly:
                  attendance, behaviour, young people&apos;s own accounts of conflict and belonging, and staff and family
                  feedback. For larger partnerships we work with an independent evaluator.
                </p>
                <p>
                  Governance documents, safeguarding policy, DBS records and insurance certificates are available on
                  request before any agreement.
                </p>
              </div>
              <p style={{ marginTop: 20 }}>
                <Link href="/impact" className="arrow-link">See case studies</Link>
              </p>
            </div>
            <div className={s.proof} style={{ alignSelf: 'start' }}>
              <Quote {...QUOTES.greenwichAchieved} size="sm" />
            </div>
          </div>
          <div style={{ marginTop: 56 }}>
            <LogoStrip />
          </div>
        </div>
      </section>

      <section className="section section--surface" id="conversation" aria-labelledby="conversation-title">
        <div className="container container--narrow">
          <h2 id="conversation-title" className="display-lg" style={{ marginBottom: 16 }}>Start a conversation</h2>
          <p className="text-lg text-muted" style={{ marginBottom: 32 }}>
            Many of our partnerships begin with a visit to a session or a short presentation to your team. Tell us a
            little about what you&apos;re working towards, and Jermaine will respond personally within{' '}
            {orTbc(SITE.partnerResponseTime, 'five working days')}.
          </p>
          <EnquiryForm
            formType="partner"
            id="partner"
            submitLabel="Send"
            success={{
              title: 'Thank you. Your message has reached Jermaine.',
              body: (
                <>
                  <p>
                    He will respond personally within {orTbc(SITE.partnerResponseTime, 'five working days')}, using
                    the email address you gave us.
                  </p>
                  <p>
                    In the meantime, you can read{' '}
                    <Link href="/impact/what-we-carry" className="inline-link">the What We Carry case study</Link>{' '}
                    from Greenwich.
                  </p>
                </>
              ),
            }}
          />
        </div>
      </section>
    </>
  );
}
