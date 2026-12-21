import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '../lib/site';
import { PROGRAMMES } from '../lib/programmes';
import { QUOTES } from '../lib/quotes';
import BbcInterview from '../components/BbcInterview';
import EventGallery from '../components/EventGallery';
import Quote from '../components/ui/Quote';
import LogoStrip from '../components/ui/LogoStrip';
import CtaBand from '../components/ui/CtaBand';
import YouTubeFacade from '../components/shared/YouTubeFacade/YouTubeFacade';
import styles from './home.module.css';

export const metadata = {
  title: { absolute: 'Learn 2 Live Legacy · Theatre, film and forgiveness' },
  description:
    'Theatre, film and spoken word programmes that help young people respond to harm with forgiveness instead of retaliation. Book for your school.',
  alternates: { canonical: '/' },
};

const AUDIENCES = [
  {
    title: 'Schools and alternative provision',
    image: '/Our Son Photo Gallery/Our Son-132.jpg',
    text: 'Theatre workshops for pupils in Key Stages 3 and 4.',
    href: '/programmes',
    cta: 'Programmes',
  },
  {
    title: 'Local authorities and violence reduction units',
    image: '/images/our-son/our-son-q-and-a.jpg',
    text: 'Youth violence prevention programmes with safeguarding and evaluation.',
    href: '/programmes',
    cta: 'Programmes',
  },
  {
    title: 'Churches and community groups',
    image: '/Our Son Photo Gallery/Our Son-41.jpg',
    text: 'Performances and conversations about grief and conflict.',
    href: '/speaking',
    cta: 'Speaking',
  },
  {
    title: 'Conferences and events',
    image: '/images/jermaine-restoration-revolution-keynote.jpg',
    text: 'Keynotes and spoken word performances by Jermaine Wong.',
    href: '/speaking',
    cta: 'Speaking',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero: full-screen photo, words on the dark side of the frame */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <Image
          src="/jermaine-wong-hero.webp"
          alt="Jermaine Wong, microphone in hand, speaking to an audience at The Restoration Revolution in London"
          fill
          priority
          sizes="100vw"
          className={styles.heroPhoto}
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <h1 id="hero-title" className={styles.heroTitle}>
              <span>Forgiveness</span> over retaliation.
            </h1>
            <p className={`text-lg ${styles.heroLede}`}>
              I’m Jermaine Wong. I use theatre, film and spoken word to help young people
              deal with anger and hurt.
            </p>
            <div className={`btn-row ${styles.actions}`}>
              <Link href="/book" className="btn-primary">Book a programme</Link>
              <Link href="/our-son#trailer" className={styles.trailer}>
                <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                  <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" />
                  <path fill="currentColor" d="M13 10v12l9-6z" />
                </svg>
                Watch the trailer
              </Link>
            </div>
          </div>
          <div className={styles.heroFoot}>
            <Link href="/impact/restoration-revolution" className={styles.heroStory}>
              <span className={styles.heroStoryLabel}>Jermaine Wong at The Restoration Revolution, London</span>
              <span className="arrow-link" aria-hidden="true">Read the story</span>
            </Link>
            <p className={styles.heroCredit}>Photo: Becky Wood for SHiFT</p>
          </div>
        </div>
      </section>

      <BbcInterview />

      {/* Why this work exists */}
      <section className="section" aria-labelledby="why-title">
        <div className={`container ${styles.story}`}>
          <figure>
            <div className={styles.scene}>
              <Image src="/images/our-son/our-son-embrace.jpg" fill sizes="(max-width: 900px) 100vw, 550px"
                alt="Two actors embrace on stage in Our Son" />
              <Image src="/images/our-son/our-son-face-off.jpg" fill sizes="(max-width: 900px) 100vw, 550px"
                className={styles.confrontation} alt="" />
            </div>
            <figcaption>Our Son · Ashley Bloom Photography</figcaption>
          </figure>
          <div>
            <h2 id="why-title" className="display-lg">Why this work exists</h2>
            <div className={styles.why}>
              <p>
                In October 2023, my son Keelen was killed. Two weeks earlier, I had finished writing a play about a
                father, a son and forgiveness. I did not write Our Son because of what happened to us. But what
                happened to us is why I will spend the rest of my life taking it to young people.
              </p>
              <p>
                For nearly 30 years I taught in inner-city London schools. I have seen what pain does when nobody
                helps a young person carry it. I have also seen what happens when they are given a story, a stage and
                a different choice.
              </p>
              <p className={styles.signature}>Jermaine Wong, Founder</p>
            </div>
            <Link href="/about#jermaine" className="btn-ghost">Read Jermaine&apos;s story</Link>
          </div>
        </div>
      </section>

      {/* Who are you? */}
      <section className="section section--surface" aria-labelledby="audiences-title">
        <div className="container">
          <div className="section-head">
            <h2 id="audiences-title" className="display-lg">Who are you?</h2>
          </div>
          <ul className={styles.audiences}>
            {AUDIENCES.map((a) => (
              <li key={a.title}>
                <Link href={a.href} className={styles.audience}>
                  <span className={styles.audiencePhoto}>
                    <Image src={a.image} alt="" fill sizes="(max-width: 700px) 100px, (max-width: 1050px) 44vw, 255px" />
                  </span>
                  <h3 className="display-sm">{a.title}</h3>
                  <p>{a.text}</p>
                  <span className="arrow-link" aria-hidden="true">{a.cta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Three ways to work with us */}
      <section className="section" aria-labelledby="ways-title">
        <div className="container">
          <div className="section-head">
            <h2 id="ways-title" className="display-lg">Three ways to work with us</h2>
          </div>
          <ol className={styles.ways}>
            {PROGRAMMES.map((p, index) => (
              <li key={p.slug} className={styles.way}>
                <h3 className="display-md">
                  <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                  {p.name}
                </h3>
                <p className={styles.waySummary}>{p.summary}</p>
                <p className={styles.wayPrice}>
                  {p.priceLabel ? <span className={styles.fee}>{p.priceLabel}</span> : (
                    <><span className={styles.wayPriceLabel}>From</span> {p.priceFrom}</>
                  )}
                </p>
                <Link href={`/programmes/${p.slug}`} className="arrow-link">
                  Find out more<span className="sr-only"> about {p.name}</span>
                </Link>
              </li>
            ))}
          </ol>
          <p className={styles.waysNote}>
            Not sure which fits? <Link href="/programmes" className="inline-link">Compare the programmes</Link> or{' '}
            <Link href="/book" className="inline-link">tell us about your setting</Link>.
          </p>
        </div>
      </section>

      {/* Our Son */}
      <section className="section" aria-labelledby="our-son-title">
        <div className={`container ${styles.split}`}>
          <div className={styles.splitText}>
            <p className="kicker">The play</p>
            <h2 id="our-son-title" className="display-xl">Our Son</h2>
            <p className="text-lg text-muted">
              A father. A son. Pride, silence and the words that never got said. Our Son is a play about fatherhood
              and forgiveness, and it sits at the heart of everything we do.
            </p>
            <Link href="/our-son" className="btn-ghost">About the play</Link>
          </div>
          <YouTubeFacade videoId={SITE.trailerVideoId} title="Our Son, trailer" poster="/images/our-son/our-son-sofa-black-white.jpg" />
        </div>
      </section>

      {/* What people notice */}
      <section className="section section--surface" aria-labelledby="notice-title">
        <div className="container">
          <div className="section-head">
            <h2 id="notice-title" className="display-lg">What people notice</h2>
          </div>
          <div className={styles.quotes}>
            <Quote {...QUOTES.markPrince} size="lg" />
            <Quote {...QUOTES.steveChalkeShort} />
          </div>
          <div className={styles.logos}>
            <LogoStrip />
          </div>
          <Link href="/impact" className="btn-ghost">See our impact</Link>
        </div>
      </section>

      <EventGallery />

      <CtaBand
        title="Bring the work to your young people."
        text={
          <>
            Tell us about your setting and we&apos;ll come back to you within{' '}
            {SITE.bookResponseTime} with dates and a clear plan.
          </>
        }
      >
        <Link href="/book" className="btn-primary">Book a programme</Link>
      </CtaBand>
    </>
  );
}
