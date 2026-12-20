import Image from 'next/image';
import Link from 'next/link';
import styles from './CaseStudyCard.module.css';

/** Card linking to one case study page. Used on Impact and beside
 *  booking buttons on programme, Training and Speaking pages. */
export default function CaseStudyCard({ study, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <article className={styles.card}>
      {study.image ? (
        <div className={styles.media}>
          <Image
            src={study.image.src}
            alt=""
            fill
            sizes="(max-width: 700px) 100vw, 400px"
            className={styles.img}
          />
        </div>
      ) : null}
      <div className={styles.body}>
        <p className={styles.setting}>{study.settingLabel}</p>
        <H className={styles.title}>
          <Link href={`/impact/${study.slug}`} className={styles.link}>
            {study.title}
          </Link>
        </H>
        <p className={styles.headline}>{study.headline}</p>
        <span className={`arrow-link ${styles.more}`} aria-hidden="true">Read the case study</span>
      </div>
    </article>
  );
}
