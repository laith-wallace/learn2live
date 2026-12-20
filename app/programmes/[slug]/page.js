import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '../../../components/ui/PageHeader';
import QuickFacts from '../../../components/ui/QuickFacts';
import Quote from '../../../components/ui/Quote';
import CaseStudyCard from '../../../components/ui/CaseStudyCard';
import Tbc from '../../../components/ui/Tbc';
import { PROGRAMMES, getProgramme } from '../../../lib/programmes';
import { getCaseStudy } from '../../../lib/case-studies';
import { QUOTES } from '../../../lib/quotes';
import s from '../../inner.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) return {};
  return {
    title: p.seo.title,
    description: p.seo.description,
    alternates: { canonical: `/programmes/${p.slug}` },
  };
}

/**
 * Programme page template. Same order on every programme so a teacher
 * who reads one can read them all: header + quick facts, what changes,
 * how it runs, extras, then booking with proof beside it.
 */
export default async function ProgrammePage({ params }) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) notFound();

  const study = getCaseStudy(p.caseStudy);
  const quote = QUOTES[p.proofQuote];
  const others = PROGRAMMES.filter((o) => o.slug !== p.slug);
  const bookHref = `/book?enquiry=${p.enquiry}#enquiry`;

  return (
    <>
      <PageHeader
        note={<Link href="/programmes" className="inline-link">Programmes</Link>}
        title={p.name}
        lede={p.tagline}
        aside={<QuickFacts items={p.facts} />}
      >
        <Link href={bookHref} className="btn-primary">Book {p.name}</Link>
      </PageHeader>

      <section className="section">
        <div className={`container ${s.withAside}`}>
          <div>
            <div className={s.block}>
              <h2 className="display-md">What changes</h2>
              <div className="prose">
                {p.whatChanges.map((t) => (
                  <p key={t} className="text-lg">{t}</p>
                ))}
              </div>
            </div>

            <div className={s.block}>
              <h2 className="display-md">{p.howTitle}</h2>
              <ol className={s.steps}>
                {p.how.map((step) => (
                  <li key={step.title} className={s.step}>
                    <span className={s.rowTitle}>{step.title}</span>
                    <span className={s.rowBody}>{step.body}</span>
                  </li>
                ))}
              </ol>
              {p.howNote ? <p className={s.note}>{p.howNote}</p> : null}
            </div>

            {p.included ? (
              <div className={s.block}>
                <h2 className="display-md">Included</h2>
                <div className="prose">
                  <ul>
                    {p.included.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}

            {p.extraSections?.map((x) => (
              <div key={x.title} className={s.block}>
                <h2 className="display-md">{x.title}</h2>
                <div className="prose">
                  <p>{x.body}</p>
                </div>
              </div>
            ))}
          </div>

          <aside className={s.aside} aria-label={`Book ${p.name}`}>
            <div className={`${s.proof} ${s.bookBox}`}>
              <p className="display-sm">From {p.priceFrom}</p>
              <Link href={bookHref} className="btn-primary">Book {p.name}</Link>
              <p className={s.muted} style={{ fontSize: '0.92rem' }}>
                Information pack: <Tbc>PDF to be supplied</Tbc>
              </p>
            </div>
            {quote ? (
              <div className={s.proof}>
                <Quote {...quote} size="sm" />
              </div>
            ) : null}
            {study ? <CaseStudyCard study={study} /> : null}
          </aside>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="other-title">
        <div className="container">
          <h2 id="other-title" className="display-md" style={{ marginBottom: 24 }}>
            Other programmes
          </h2>
          <ul className={s.rows}>
            {others.map((o) => (
              <li key={o.slug} className={s.row}>
                <Link href={`/programmes/${o.slug}`} className={`${s.rowTitle} inline-link`}>
                  {o.name}
                </Link>
                <div>
                  <p className={s.rowBody}>{o.summary}</p>
                  <p className={s.rowPrice}>From {o.priceFrom}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
