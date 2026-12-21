import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import CaseStudyGrid from '../../components/ui/CaseStudyGrid';
import CtaBand from '../../components/ui/CtaBand';
import { CASE_STUDIES, SETTINGS } from '../../lib/case-studies';
import s from '../inner.module.css';

export const metadata = {
  title: 'Impact and case studies · Learn 2 Live Legacy',
  description:
    'What changes when young people meet story: case studies from Greenwich, the Kiyan Prince Foundation, The Restoration Revolution and more.',
  alternates: { canonical: '/impact' },
};

const MEASURES = [
  'attendance and punctuality of the core group, before and after',
  'behaviour incidents and restorative conversations',
  "young people's own accounts, before and after, of handling conflict and their sense of belonging",
  'staff observations and parent or carer feedback',
  'anonymised case studies',
];

export default function ImpactPage() {
  return (
    <>
      <PageHeader
        note="Impact"
        landscape
        photo="/images/our-son/our-son-q-and-a.jpg"
        title={<>What <span className="text-accent">changes</span></>}
        lede="We measure what matters to the people we work with: whether young people turn up, how they handle conflict, and what they say about themselves. We report what we find honestly, including where the evidence still needs to grow."
      >
        <a className="btn-primary" href="#cases">Explore case studies</a>
      </PageHeader>

      <section className="section" id="cases" aria-labelledby="cases-title">
        <div className="container">
          <div className="section-head">
            <h2 id="cases-title" className="display-lg">Case studies</h2>
            <p>Real settings, real young people, honest results.</p>
          </div>
          <CaseStudyGrid studies={CASE_STUDIES} settings={SETTINGS} />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="evaluate-title">
        <div className={`container ${s.cols}`}>
          <div>
            <h2 id="evaluate-title" className="display-md" style={{ marginBottom: 20 }}>How we evaluate</h2>
            <div className="prose">
              <p>
                For every programme we agree measures with the school or commissioner at the start. These usually
                include:
              </p>
              <ul>
                {MEASURES.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <p>You receive a short written report at the end.</p>
            </div>
          </div>
          <div>
            <h2 className="display-md" style={{ marginBottom: 20 }}>Before Learn 2 Live Legacy</h2>
            <div className="prose">
              <p>
                Throughout nearly 30 years in London secondary schools, Jermaine used theatre, film and spoken word to
                re-engage pupils at risk of exclusion. That work improved attendance, punctuality and participation,
                and produced public performances by young people who had rarely been trusted with a stage.
              </p>
              <p>
                Since 2008 he has led at least two whole-school productions every year, alongside a range of
                short film projects with young people.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Bring the work to your young people."
        text="Every programme comes with outcome measures agreed at the start and a written report at the end."
      >
        <Link href="/book" className="btn-primary">Book a programme</Link>
      </CtaBand>
    </>
  );
}
