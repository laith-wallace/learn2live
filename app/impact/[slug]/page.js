import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '../../../components/ui/PageHeader';
import Quote from '../../../components/ui/Quote';
import CaseStudyCard from '../../../components/ui/CaseStudyCard';
import { CASE_STUDIES, getCaseStudy } from '../../../lib/case-studies';
import { QUOTES } from '../../../lib/quotes';
import s from '../../inner.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  const description = typeof c.headline === 'string' ? c.headline : c.title;
  return {
    title: `${c.title} · Case study`,
    description,
    alternates: { canonical: `/impact/${c.slug}` },
  };
}

function Part({ title, children }) {
  if (!children) return null;
  return (
    <div className={s.block}>
      <h2 className="display-md">{title}</h2>
      <div className="prose text-lg">
        <p>{children}</p>
      </div>
    </div>
  );
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const quotes = c.quotes.map((k) => QUOTES[k]).filter(Boolean);
  const more = CASE_STUDIES.filter((o) => o.slug !== c.slug && o.setting === c.setting).slice(0, 2);

  return (
    <>
      <PageHeader
        detail
        backdrop={c.backdrop}
        title={c.title}
        lede={c.headline}
        aside={c.heroImage && (
          <Image
            src={c.heroImage.src}
            alt={c.heroImage.alt}
            width={c.heroImage.width}
            height={c.heroImage.height}
            className={s.caseHero}
            priority
            sizes="(max-width: 510px) 90vw, (max-width: 800px) 460px, (max-width: 1180px) 40vw, 460px"
          />
        )}
      >
        <Link href="/impact" className="arrow-link">All case studies</Link>
      </PageHeader>

      <section className="section">
        <div className={`container ${s.withAside}`}>
          <article>
            <Part title="The challenge">{c.challenge}</Part>
            <Part title="What we did">{c.whatWeDid}</Part>
            {c.bodyPhoto && (
              <figure className={`${s.block} ${s.figure}`}>
                <Image
                  src={c.bodyPhoto.src}
                  alt={c.bodyPhoto.alt}
                  width={c.bodyPhoto.width}
                  height={c.bodyPhoto.height}
                  sizes="(max-width: 960px) 90vw, 630px"
                />
                <figcaption className={s.credit}>{c.bodyPhoto.caption}</figcaption>
              </figure>
            )}
            <Part title="What changed">{c.whatChanged}</Part>

            {quotes.length ? (
              <div className={s.block}>
                <h2 className="display-md">In their words</h2>
                <div className={s.quoteList}>
                  {quotes.map((q) => (
                    <Quote key={q.text} {...q} />
                  ))}
                </div>
              </div>
            ) : null}

            {c.honestNote ? (
              <div className={`${s.block} ${s.proof}`}>
                <h2 className="display-sm" style={{ marginBottom: 12 }}>An honest note</h2>
                <p className={s.muted}>{c.honestNote}</p>
              </div>
            ) : null}
          </article>

          <aside className={s.aside} aria-label="At a glance">
            {c.image ? (
              <figure className={s.figure}>
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  width={c.image.width}
                  height={c.image.height}
                  sizes="(max-width: 960px) 100vw, 400px"
                />
                <figcaption className={s.credit}>{c.image.credit}</figcaption>
              </figure>
            ) : null}
            <div className={s.proof}>
              <h2 className={s.proofTitle}>At a glance</h2>
              <ul className={s.rows}>
                {c.atAGlance.map((item, i) => (
                  <li key={i} className={s.row} style={{ gridTemplateColumns: '1fr', padding: '12px 0' }}>
                    <span className={s.rowBody}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${s.proof} ${s.bookBox}`}>
              {c.cta.map((b, i) => (
                <Link key={b.href} href={b.href} className={i === 0 ? 'btn-ghost' : 'btn-primary'}>
                  {b.label}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {more.length ? (
        <section className="section section--surface" aria-labelledby="more-title">
          <div className="container">
            <h2 id="more-title" className="display-md" style={{ marginBottom: 24 }}>More case studies like this</h2>
            <ul className={s.cards}>
              {more.map((m) => (
                <li key={m.slug}>
                  <CaseStudyCard study={m} />
                </li>
              ))}
            </ul>
            <p className={s.note}>
              <Link href="/impact" className="arrow-link">All case studies</Link>
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}
