import Image from 'next/image';
import Link from 'next/link';
import CtaBand from '../../../components/ui/CtaBand';
import Quote from '../../../components/ui/Quote';
import { QUOTES } from '../../../lib/quotes';
import styles from './Encounter.module.css';

export default function Encounter({ programme, bookHref }) {
  return (
    <>
      <header className={styles.hero}>
        <div className={styles.stage}>
          <Image
            src="/images/our-son/our-son-q-and-a.jpg"
            alt="Jermaine Wong takes questions from the audience with the cast of Our Son behind him"
            fill priority sizes="(max-width: 800px) 100vw, (max-width: 1150px) 84vw, 70vw"
          />
        </div>
        <div className={`container ${styles.intro}`}>
          <div>
            <h1 className="display-xl">The <span className="text-accent">Encounter</span></h1>
            <p className="text-lg">{programme.tagline}</p>
            <div className="btn-row">
              <Link href={bookHref} className="btn-primary">Invite Jermaine to speak</Link>
              <a href="#event" className="btn-ghost">Event details</a>
            </div>
          </div>
        </div>
      </header>

      <section className="section section--surface" id="event" aria-labelledby="event-title">
        <div className={`container ${styles.pair}`}>
          <figure>
            <Image
              src="/images/jermaine-restoration-revolution-keynote.jpg"
              alt="Jermaine reaches towards the front row during his London keynote"
              width={750} height={500} sizes="(max-width: 800px) 90vw, 560px"
            />
            <figcaption>The Restoration Revolution, London · Becky Wood for SHiFT</figcaption>
          </figure>
          <div className={styles.copy}>
            <h2 id="event-title" className="display-lg">What would you like your audience to discuss?</h2>
            <p>For a council bringing youth workers and community leaders together, Jermaine can open a conversation about what happens before a young person retaliates.</p>
            <p>For a school assembly or a community event, he can use spoken word and stories from his own life to explore pride, grief and the choice to forgive.</p>
            <dl className={styles.facts}>
              {programme.facts.map(({ label, value }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <Link className="arrow-link" href="/speaking">Explore Jermaine’s talks</Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="keynote-title">
        <div className={`container ${styles.keynote}`}>
          <div className={styles.copy}>
            <h2 id="keynote-title" className="display-lg">The Restoration Revolution</h2>
            <p>At this national gathering on justice reform, Jermaine brought judges, police and community practitioners into the conversation. He closed his London keynote by explaining why forgiveness belongs at the centre of how we respond to harm.</p>
            <Quote {...QUOTES.amyLudlow} />
            <Link href="/impact/restoration-revolution" className="arrow-link">Read the case study</Link>
          </div>
          <figure>
            <Image
              src="/images/jermaine-restoration-revolution-portrait.jpg"
              alt="Jermaine speaking into a handheld microphone at The Restoration Revolution"
              width={750} height={1125} sizes="(max-width: 800px) 90vw, 420px"
            />
            <figcaption>Photo by Becky Wood for SHiFT</figcaption>
          </figure>
        </div>
      </section>

      <CtaBand title="Invite Jermaine to speak" text="Tell us who’s coming, where you’re meeting and the date you have in mind. We’ll agree the timing with you and send a quote.">
        <Link href={bookHref} className="btn-primary">Request a quote</Link>
      </CtaBand>
    </>
  );
}
