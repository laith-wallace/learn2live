import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import CaseStudyCard from '../../components/ui/CaseStudyCard';
import Quote from '../../components/ui/Quote';
import { getCaseStudy } from '../../lib/case-studies';
import { QUOTES } from '../../lib/quotes';
import s from '../inner.module.css';

export const metadata = {
  title: 'Staff training · Restorative responses to conflict',
  description:
    'INSET and training for schools, youth workers and parents on calm, restorative responses to conflict, using STEPS.',
  alternates: { canonical: '/training' },
};

const OFFERS = [
  {
    title: 'For schools and staff teams',
    body: 'A half-day or full-day INSET on restorative, trauma-aware responses to conflict, introducing STEPS as a whole-school language. Practical, classroom-ready, and drawn from nearly 30 years in inner-city schools.',
    price: 'Half day £750, full day £1,250',
  },
  {
    title: 'For youth workers and practitioners',
    body: "Using story, drama and spoken word to open conversations about harm, anger and forgiveness, even with young people who won't usually talk.",
    price: 'Half day £750',
  },
  {
    title: 'For parents and carers',
    body: 'An evening session on talking with teenagers about conflict, pride and safety, and how to stay connected when they pull away.',
    price: '£500',
  },
  {
    title: 'Bespoke training',
    body: 'For trusts, local authorities and partnerships that want something shaped around their own context.',
    price: 'Price on request',
  },
];

export default function TrainingPage() {
  return (
    <>
      <PageHeader
        note="Staff, youth workers and parents"
        landscape
        photo="/Our Son Photo Gallery/Our Son-41.jpg"
        title={<>Training for the adults who <span className="text-accent">hold the line</span></>}
        lede="Young people learn how to handle conflict from the adults around them. Our training gives staff, youth workers and parents a calm, shared approach to the moments that test everyone."
      >
        <Link href="/book?enquiry=training#enquiry" className="btn-primary">Enquire about training</Link>
      </PageHeader>

      <section className="section">
        <div className={`container ${s.withAside}`}>
          <ul className={s.rows}>
            {OFFERS.map((o) => (
              <li key={o.title} className={s.row}>
                <h2 className={s.rowTitle}>{o.title}</h2>
                <div>
                  <p className={s.rowBody}>{o.body}</p>
                  <p className={s.rowPrice}>{o.price}</p>
                </div>
              </li>
            ))}
          </ul>
          <aside className={s.aside} aria-label="Enquire about training">
            <div className={`${s.proof} ${s.bookBox}`}>
              <p className="display-sm">Plan a training day</p>
              <p className={s.muted}>
                Tell us who the training is for and when, and we&apos;ll shape the day around your setting. A
                keynote can open a full training day: see <Link href="/speaking" className="inline-link">Speaking</Link>.
              </p>
              <Link href="/book?enquiry=training#enquiry" className="btn-primary">Enquire about training</Link>
            </div>
            <div className={s.proof}>
              <Quote {...QUOTES.steveChalkeShort} size="sm" />
            </div>
            <CaseStudyCard study={getCaseStudy('what-we-carry')} />
          </aside>
        </div>
      </section>
    </>
  );
}
