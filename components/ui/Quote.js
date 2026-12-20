import styles from './Quote.module.css';

/**
 * Attributed quote. Every quote on the site carries a name and a role:
 * unattributed testimonials were removed at the content doc's request.
 */
export default function Quote({ text, name, role, size = 'md' }) {
  return (
    <figure className={`${styles.quote} ${styles[size] || ''}`}>
      <blockquote className={styles.text}>
        <p>&ldquo;{text}&rdquo;</p>
      </blockquote>
      <figcaption className={styles.cite}>
        <span className={styles.name}>{name}</span>
        {role ? <span className={styles.role}>{role}</span> : null}
      </figcaption>
    </figure>
  );
}
