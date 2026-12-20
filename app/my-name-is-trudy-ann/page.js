import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import Quote from '../../components/ui/Quote';
import Tbc from '../../components/ui/Tbc';
import EnquiryForm from '../../components/forms/EnquiryForm';
import { QUOTES } from '../../lib/quotes';
import s from '../inner.module.css';

export const metadata = {
  title: 'My Name Is Trudy-Ann · New play in development',
  description:
    'A new play about grooming, harm and finding your voice, in development for schools and professionals. Register your interest.',
  alternates: { canonical: '/my-name-is-trudy-ann' },
};

export default function TrudyAnnPage() {
  return (
    <>
      <PageHeader
        title="My Name Is Trudy-Ann"
        lede="A play about grooming, harm and finding your voice. A new play by Jermaine Wong, in development."
      >
        <a href="#register" className="btn-primary">Register your interest</a>
        <Link href="/partner-with-us" className="btn-ghost">Partner with us</Link>
      </PageHeader>

      <section className="section" aria-labelledby="play-title">
        <div className={`container ${s.withAside}`}>
          <div>
            <div className={s.block}>
              <h2 id="play-title" className="display-lg">The play</h2>
              <div className="prose text-lg">
                <p>
                  Trudy-Ann is 15. After a falling-out with her mother, she is living in a hostel where nobody is
                  looking out for her. When she comes home to see her baby brother, her stepfather gives her the
                  attention she has been missing, and an adult who should have protected her begins to groom her.
                </p>
                <p>
                  My Name Is Trudy-Ann shows how grooming happens inside a family: slowly, deliberately, and in plain
                  sight. It is honest about who is responsible. And it follows a girl who has been called many things
                  by other people as she finds the courage to speak in her own name.
                </p>
              </div>
            </div>

            <div className={s.block}>
              <h2 className="display-lg">Why it matters</h2>
              <div className="prose">
                <p>
                  The harm young people face doesn&apos;t only happen on the street. Some of it happens at home, from
                  people they trust, and much of it is never named. This play helps young people recognise grooming,
                  understand that it is never their fault, and know how to get help. It helps the adults around them
                  see the signs earlier.
                </p>
                <p>
                  My Name Is Trudy-Ann sits alongside <Link href="/our-son" className="inline-link">Our Son</Link>.
                  Our Son works with young men on pride, retaliation and fatherhood. My Name Is Trudy-Ann works on
                  exploitation and on protecting girls and families. In this work, forgiveness is always the choice
                  of the person harmed, never something they owe.
                </p>
              </div>
            </div>

            <div className={s.block}>
              <h2 className="display-lg">How it&apos;s being made</h2>
              <div className="prose">
                <p>
                  The play is being revised for schools, youth settings and community venues, with a separate version
                  for professionals. It is being reviewed by safeguarding specialists before it tours. Every
                  performance will have an agreed process with the setting&apos;s designated safeguarding lead, a
                  trained facilitator in the room, and clear signposting and aftercare.
                </p>
              </div>
            </div>
          </div>

          <div className={s.aside}>
            <dl className={s.proof} aria-label="About the play">
              {[
                ['Running time', '45-minute play, followed by hot seating and an optional workshop'],
                ['Cast', '4'],
                ['Ages', 'Year 9 and above'],
                ['Planned for', <Tbc key="p">year/season</Tbc>],
                ['Produced by', 'Final Call Productions'],
              ].map(([k, v]) => (
                <div key={k} className={s.row} style={{ gridTemplateColumns: '1fr', padding: '12px 0' }}>
                  <dt className={s.rowTitle}>{k}</dt>
                  <dd className={s.rowBody}>{v}</dd>
                </div>
              ))}
            </dl>
            <div className={s.proof}>
              <Quote {...QUOTES.colinBurton} size="sm" />
              <p className={s.note}>
                <Tbc>year; confirm permission</Tbc>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface" id="register" aria-labelledby="register-title">
        <div className={`container ${s.withAside}`}>
          <div>
            <h2 id="register-title" className="display-lg" style={{ marginBottom: 16 }}>Partner with us on this play</h2>
            <p className="text-lg text-muted" style={{ marginBottom: 32 }}>
              We&apos;re looking for partners to support its development, early readings and first tour:
              commissioners, schools, theatres and funders who want to help shape it from the start.
            </p>
            <EnquiryForm
              formType="interest"
              id="interest"
              submitLabel="Register your interest"
              success={{
                title: 'Thank you. Your interest is registered.',
                body: (
                  <p>
                    Jermaine will be in touch about readings, the first tour and how to get involved. You can also{' '}
                    <Link href="/partner-with-us" className="inline-link">read about partnering with us</Link>.
                  </p>
                ),
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
