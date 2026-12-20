import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import Quote from '../../components/ui/Quote';
import EnquiryForm from '../../components/forms/EnquiryForm';
import Tbc, { orTbc } from '../../components/ui/Tbc';
import { SITE } from '../../lib/site';
import { QUOTES } from '../../lib/quotes';
import s from '../inner.module.css';

export const metadata = {
  title: 'Book a programme · Learn 2 Live Legacy',
  description:
    'Tell us about your setting, or book a call with Jermaine. We’ll come back to you with dates, a clear plan and a quote.',
  alternates: { canonical: '/book' },
};

const TRUST = [
  'Enhanced DBS checked',
  'Fully insured',
  'Works within your safeguarding policies',
  'Evaluation report included',
];

export default function BookPage() {
  const reply = orTbc(SITE.bookResponseTime, 'two working days');
  return (
    <>
      <PageHeader
        title="Book a programme"
        lede={
          <>
            Tell us a little about your setting and we&apos;ll come back to you within {reply} with available dates, a
            clear plan and a quote.
          </>
        }
      />

      <section className="section" aria-labelledby="ways-title">
        <div className="container">
          <h2 id="ways-title" className="sr-only">Two ways to book</h2>
          <div className={s.cols}>
            <div className={`${s.proof} ${s.bookBox}`}>
              <h3 className="display-sm">Book a call</h3>
              <p className={s.muted}>Pick a 20-minute slot to talk it through with Jermaine.</p>
              {SITE.schedulingUrl ? (
                <a href={SITE.schedulingUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">
                  Choose a time (opens in a new tab)
                </a>
              ) : (
                <p><Tbc>Scheduling tool: Calendly or Acuity, once the account is set up</Tbc></p>
              )}
            </div>
            <div className={`${s.proof} ${s.bookBox}`}>
              <h3 className="display-sm">Send an enquiry</h3>
              <p className={s.muted}>
                Fill in the form below. Prefer to talk? Call{' '}
                {SITE.phone ? <a className="inline-link" href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a> : <Tbc>phone</Tbc>}{' '}
                or email{' '}
                {SITE.email ? <a className="inline-link" href={`mailto:${SITE.email}`}>{SITE.email}</a> : <Tbc>email</Tbc>}.
              </p>
              <a href="#enquiry" className="btn-ghost">Go to the form</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface" id="enquiry" aria-labelledby="enquiry-title">
        <div className={`container ${s.withAside}`}>
          <div>
            <h2 id="enquiry-title" className="display-lg" style={{ marginBottom: 32 }}>Send an enquiry</h2>
            <EnquiryForm
              formType="book"
              id="book"
              submitLabel="Send enquiry"
              presetFromQuery="enquiry"
              success={{
                title: 'Thank you. Your enquiry has reached us.',
                body: (
                  <>
                    <p>Jermaine will be in touch within {reply}.</p>
                    <p>
                      In the meantime, you might like to read about{' '}
                      <Link href="/programmes" className="inline-link">the programmes</Link> or see{' '}
                      <Link href="/impact" className="inline-link">our case studies</Link>.
                    </p>
                  </>
                ),
              }}
            />
          </div>
          <aside className={s.aside} aria-label="Why book with us">
            <div className={s.proof}>
              <Quote {...QUOTES.greenwichAchieved} size="sm" />
            </div>
            <div className={s.proof}>
              <ul className="prose">
                {TRUST.map((t) => (
                  <li key={t} style={{ color: 'var(--text-primary)' }}>{t}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="funding-title">
        <div className="container container--narrow">
          <h2 id="funding-title" className="display-md" style={{ marginBottom: 20 }}>Funding</h2>
          <div className="prose">
            <p>
              Many schools fund our work through{' '}
              <Tbc>pupil premium, PSHE budgets or local violence reduction funding: confirm which before publishing</Tbc>.
              If you&apos;re applying for funding, your school or trust can apply as lead, with Learn 2 Live Legacy as
              delivery partner. We&apos;re happy to support your bid with a costed outline and evaluation plan.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
