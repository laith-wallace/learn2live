import Image from 'next/image';
import styles from './Quote.module.css';

/**
 * Attributed quote. Every quote on the site carries a name and a role:
 * unattributed testimonials were removed at the content doc's request.
 */
export default function Quote({ text, name, role, portrait, portraitTransform, size = 'md' }) {
  return (
    <figure className={`${styles.quote} ${styles[size] || ''}`}>
      <div className={styles.mark} aria-hidden="true">
        <svg width="48" height="36" viewBox="0 0 48 36" fill="currentColor">
          <path d="M20 0C7 4 0 13 0 24a11 11 0 1 0 11-11C13 9 16 6 22 4ZM46 0C33 4 26 13 26 24a11 11 0 1 0 11-11C39 9 42 6 48 4Z" />
        </svg>
      </div>
      <blockquote className={styles.text}>
        <p>{text}</p>
      </blockquote>
      <figcaption className={styles.cite}>
        {portrait && (
          <span className={styles.portrait}>
            <Image src={portrait} alt="" width={64} height={64} style={{ transform: portraitTransform }} unoptimized />
          </span>
        )}
        <span className={styles.author}>
          <span className={styles.name}>{name}</span>
          {role && <span className={styles.role}>{role}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
