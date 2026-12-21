import Image from 'next/image';
import { SITE } from '../../lib/site';
import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import CtaBand from '../../components/ui/CtaBand';
import s from '../inner.module.css';

export const metadata = {
  title: 'About Jermaine Wong · Learn 2 Live Legacy',
  description:
    'Playwright, filmmaker and drama teacher with nearly 30 years in inner-city schools, using story to confront violence and build forgiveness.',
  alternates: { canonical: '/about' },
};

const HOW = [
  [
    'Lived experience, professional standards',
    'Every programme is shaped by lived experience and delivered to the safeguarding, planning and evaluation standards that schools and commissioners expect.',
  ],
  [
    'Built for real classrooms',
    'Our sessions are structured, scaffolded and SEND-aware, designed by someone who has taught the pupils who find school hardest.',
  ],
  [
    'Art that does the work',
    'The message lives inside the story. Young people are never lectured; they are moved, challenged and given a voice.',
  ],
  [
    'Measured honestly',
    "We track what changes, such as attendance, behaviour and young people's own accounts, and we report what we find, not what sounds good.",
  ],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        note="About Learn 2 Live Legacy"
        photo="/jermaine-wong-profile.jpg"
        title={<>Lasting change starts <span className="text-accent">on the inside.</span></>}
        lede="Learn 2 Live Legacy exists to change how young people, families and institutions respond to pain. We work to move them away from retaliation, silence and hopelessness, and towards forgiveness, responsibility and healing."
      >
        <a className="btn-primary" href="#jermaine">Meet Jermaine</a>
        <a className="btn-ghost" href="#how">How we work</a>
      </PageHeader>

      <section className="section" aria-labelledby="believe-title">
        <div className={`container ${s.manifesto}`}>
          <div>
            <h2 id="believe-title" className="kicker">What we believe</h2>
            <p className="display-md">We treat forgiveness as a <span className="text-accent">decision</span>, not a feeling.</p>
          </div>
          <div className="prose text-lg">
            <p>
              Violence rarely begins with a weapon. It begins with a wound that nobody named, a pride that couldn&apos;t
              back down, a bitterness that grew because there was nowhere else for it to go. Behaviour policies and
              police tape deal with what happens next. We work earlier, with what is happening inside.
            </p>
            <p>
              Forgiveness is a decision to stop the harm travelling any
              further. It doesn&apos;t excuse what was done, and it doesn&apos;t mean pretending it didn&apos;t hurt. It
              means refusing to let the worst thing that happened to you decide who you become.
            </p>
            <p>
              Story makes that possible. A young person who won&apos;t talk about their own anger will talk about a
              character&apos;s. A play gives them distance; a workshop gives them a voice; a film they make themselves
              gives them something to be proud of.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--surface" id="jermaine" aria-labelledby="jermaine-title">
        <div className={`container ${s.withAside}`}>
          <div>
            <h2 id="jermaine-title" className="display-lg" style={{ marginBottom: 28 }}>Jermaine Wong, Founder</h2>
            <div className="prose">
              <p>
                Jermaine Wong is a playwright, filmmaker, spoken word artist and QTS-qualified drama teacher with
                nearly 30 years in inner-city secondary education. He was Head of Drama at Archbishop Tenison’s School
                in Lambeth from 2008 to 2018, then specialist performing arts teacher at St Gabriel’s College, writing
                and directing whole-school productions every Christmas and Easter. Much of his career has been spent
                with the pupils who found school hardest, including those with SEND and social, emotional and mental
                health needs. Through applied theatre, film and spoken word, he rebuilt their attendance, confidence
                and self-control.
              </p>
              <p>
                <a className="inline-link" href="https://www.youtube.com/watch?v=_qtjZkFMejw">Watch Jermaine’s interview with the BBC</a>
              </p>
              <p>
                In 2023 he completed Our Son, a play about a father, a son and forgiveness. Two weeks later, in
                October 2023, his own son Keelen was killed. The play was already written. What changed was its
                weight, and his sense of what it was for.
              </p>
              <p>
                Learn 2 Live Legacy is the result: a body of work that carries pain honestly without leaving people
                there. Jermaine is also the Creative Director of Final Call Productions, the award-winning creative production
                company behind his theatre and film work. He is a minister, a public speaker and a father, and he now
                lives and works in Peterborough. In 2026 he was artist in residence and a keynote speaker at The Restoration Revolution, the national gathering on
                justice reform convened by Oasis and SHiFT.
              </p>
              <h3 className="display-sm">Awards for <em>No Poetry</em></h3>
              <p>A short film by Final Call Productions</p>
              <ul>
                <li>Best Screenplay (Short Film), International Christian Film and Music Festival 2018</li>
                <li>Best of the Fest, Short Film, Inspired Faith Film Festival 2018</li>
                <li>Best Mini-Film, Christian Online Film Festival, September 2017</li>
              </ul>
            </div>
          </div>
          <figure className={`${s.figure} ${s.aside}`}>
            <Image
              src="/images/jermaine-restoration-revolution-portrait.jpg"
              alt="Jermaine Wong, in a grey jacket, speaking into a microphone"
              width={750}
              height={1125}
              sizes="(max-width: 960px) 100vw, 400px"
            />
            <figcaption className={s.credit}>Photo: Becky Wood for SHiFT, at The Restoration Revolution.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="how" aria-labelledby="how-title">
        <div className="container">
          <h2 id="how-title" className="display-lg" style={{ marginBottom: 28 }}>How we work</h2>
          <ul className={s.principles}>
            {HOW.map(([title, body]) => (
              <li key={title}>
                <h3 className="display-sm">{title}</h3>
                <p className={s.rowBody}>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="fcp-title">
        <div className="container container--narrow">
          <h2 id="fcp-title" className="display-md" style={{ marginBottom: 20 }}>
            Learn 2 Live Legacy and Final Call Productions
          </h2>
          <div className="prose">
            <p>
              Learn 2 Live Legacy is our programme of work with young people, schools and communities. Final Call
              Productions is the creative company behind the theatre and film. Two names, one mission. Commissioned
              work is contracted through {SITE.companyName}, which trades as Final Call Productions.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="See what we bring to schools and communities."
        text="Three programmes, from a single day to a full term, all built around Our Son and STEPS."
      >
        <Link href="/programmes" className="btn-primary">See our programmes</Link>
      </CtaBand>
    </>
  );
}
