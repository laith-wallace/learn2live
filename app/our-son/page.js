import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '../../components/ui/PageHeader';
import VideoPlayer from '../../components/ui/VideoPlayer';
import Quote from '../../components/ui/Quote';
import CtaBand from '../../components/ui/CtaBand';
import YouTubeFacade from '../../components/shared/YouTubeFacade/YouTubeFacade';
import { SITE } from '../../lib/site';
import { QUOTES } from '../../lib/quotes';
import s from '../inner.module.css';

export const metadata = {
  title: 'Our Son · A play by Jermaine Wong',
  description:
    'A play about fathers, sons and the truth between them. Touring to schools, theatres and community venues, with Q&A and workshops.',
  alternates: { canonical: '/our-son' },
};

// Production stills, Ashley Bloom Photography. Web copies of picks from public/Our Son Photo Gallery.
const STILLS = [
  { src: '/images/our-son/our-son-embrace.jpg', width: 1800, height: 1200, alt: 'Two actors in a tight embrace on stage, one with his face pressed into the other’s shoulder' },
  { src: '/images/our-son/our-son-argument.jpg', width: 1200, height: 1800, alt: 'A man in a hooded top speaks with open hands while another man stands close behind him' },
  { src: '/images/our-son/our-son-face-off.jpg', width: 1800, height: 1200, alt: 'An older man and a younger man in a puffer jacket face each other across the stage' },
  { src: '/images/our-son/our-son-monologue.jpg', width: 1800, height: 1200, alt: 'An actress in a pale blue T-shirt speaks alone in a spotlight' },
  { src: '/images/our-son/our-son-comfort.jpg', width: 1200, height: 1800, alt: 'A man holds a crying woman on a sofa' },
  { src: '/images/our-son/our-son-sofa-black-white.jpg', width: 1800, height: 1200, alt: 'Black and white photo of two men sitting side by side on a sofa, both looking down' },
  { src: '/images/our-son/our-son-father-portrait.jpg', width: 1200, height: 1800, alt: 'A man in a green T-shirt stands still with his hands clasped, looking out at the audience' },
  { src: '/images/our-son/our-son-stage-wide.jpg', width: 1800, height: 1200, alt: 'Wide view of the stage set with a sofa and coffee table, an audience member watching in the foreground' },
  { src: '/images/our-son/our-son-q-and-a.jpg', width: 1800, height: 1200, alt: 'Jermaine Wong speaks to the audience after the performance while the cast sit behind him' },
];

export default function OurSonPage() {
  return (
    <>
      <PageHeader
        landscape
        photo="/images/our-son/our-son-face-off.jpg"
        title={<>Our <span className="text-accent">Son</span></>}
        lede="A play about fathers, sons, and the truth that waits between them."
      >
        <Link href="/book?enquiry=our-son#enquiry" className="btn-primary">Book a performance</Link>
        <a href="#trailer" className="btn-ghost">Watch the trailer</a>
      </PageHeader>

      <section className="section" id="trailer" aria-label="Trailer">
        <div className="container">
          <YouTubeFacade videoId={SITE.trailerVideoId} title="Our Son, trailer" poster="/images/our-son/our-son-sofa-black-white.jpg" />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="play-title">
        <div className={`container ${s.withAside}`}>
          <div>
            <h2 id="play-title" className="display-lg" style={{ marginBottom: 24 }}>The play</h2>
            <div className="prose text-lg">
              <p>
                A father and son who love each other and can&apos;t say so. A household held together by pride and
                silence. A truth buried long enough to become a wound. Our Son follows a family as old secrets surface and both men must decide whether to keep defending
                themselves or risk being honest.
              </p>
              <p>
                It is a story about masculinity, inheritance and the courage it takes to forgive, and to be forgiven.
                Young audiences recognise it immediately. Adults often recognise it more slowly, and more painfully.
              </p>
              <h2 className="display-sm">Content guidance</h2>
              <p>
                Our Son explores family conflict, fatherhood, pride and a family secret kept for too long.
                It includes raised voices, emotionally intense scenes, references to violence and some strong language.
                It touches on grief, absence and forgiveness, which some young people may find difficult,
                especially those who have been bereaved or affected by violence.
              </p>
              <p>
                We share full guidance with every school before the performance, so staff can prepare young people
                and arrange support, and a Q&amp;A with the cast follows every performance.
              </p>
            </div>
          </div>
          <dl className={`${s.proof} ${s.aside}`} aria-label="About the performance">
            {[
              ['Running time', '60 minutes, followed by a Q&A'],
              ['Suitable for', 'Ages 13 and up'],
              ['Cast', '4 professional actors'],
            ].map(([k, v]) => (
              <div key={k} className={s.row} style={{ gridTemplateColumns: '1fr', padding: '14px 0' }}>
                <dt className={s.rowTitle}>{k}</dt>
                <dd className={s.rowBody}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="stage-title">
        <div className="container">
          <h2 id="stage-title" className="display-lg" style={{ marginBottom: 32 }}>Our Son on stage</h2>
          <ul className={s.gallery}>
            {STILLS.map((p) => (
              <li key={p.src}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px"
                />
              </li>
            ))}
          </ul>
          <p className={s.credit} style={{ marginTop: 16 }}>Photos: Ashley Bloom Photography.</p>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="why-title">
        <div className={`container ${s.cols}`} style={{ alignItems: 'center' }}>
          <div>
            <h2 id="why-title" className="display-lg" style={{ marginBottom: 24 }}>Why it matters</h2>
            <div className="prose text-lg">
              <p>
                Jermaine finished writing Our Son in 2023. Two weeks later, his son Keelen was killed. The play was not
                written in response to that loss; it was already complete. But it has come to carry a weight no one
                intended, and it is why Jermaine has committed to taking it to young people wherever they are.
              </p>
            </div>
          </div>
          <VideoPlayer
            source="/Jermaine-Wong_Our%20Son.mp4"
            title="Jermaine Wong on writing Our Son"
            poster="/images/our-son/jermaine-interview.webp"
            duration="1:14"
            label="Watch Jermaine"
          />
        </div>
      </section>

      <section className="section" aria-labelledby="where-title">
        <div className="container container--narrow">
          <h2 id="where-title" className="display-lg" style={{ marginBottom: 24 }}>Where it&apos;s performed</h2>
          <div className="prose">
            <p>
              Our Son tours to schools, alternative provision, theatres, churches and community venues. It works on a
              full stage or in a school hall. It is the opening of{' '}
              <Link href="/programmes/the-full-framework" className="inline-link">The Full Framework</Link>, and it
              can also be booked on its own, followed by a Q&amp;A.
            </p>
            <p>
              To bring Our Son to your school, theatre or venue,{' '}
              <Link href="/book?enquiry=our-son#enquiry" className="inline-link">get in touch</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="say-title">
        <div className="container container--narrow">
          <h2 id="say-title" className="display-lg" style={{ marginBottom: 32 }}>What audiences say</h2>
          <Quote {...QUOTES.markPrince} size="lg" />
        </div>
      </section>

      <section className="section" aria-labelledby="teachers-title">
        <div className="container container--narrow">
          <h2 id="teachers-title" className="display-lg" style={{ marginBottom: 24 }}>For teachers</h2>
          <div className="prose">
            <p>
              A free resource pack supports the performance, with pre-show discussion prompts, character and theme
              work for AQA Drama live theatre evaluation, and a follow-up lesson on conflict and forgiveness.
            </p>
          </div>
          <p className={s.note}>Our Son is produced by Final Call Productions.</p>
        </div>
      </section>

      <CtaBand
        title="Bring Our Son to your school or venue."
        text="Book it on its own with a Q&A, or as the opening of The Full Framework."
      >
        <Link href="/book?enquiry=our-son#enquiry" className="btn-primary">Book a performance</Link>
      </CtaBand>
    </>
  );
}
