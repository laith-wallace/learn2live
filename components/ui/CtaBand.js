import styles from './CtaBand.module.css';

/** Closing band at the foot of a page. One heading, one line, buttons. */
export default function CtaBand({ title, text, children }) {
  return (
    <section className={styles.band} aria-labelledby="cta-band-title">
      <div className="container">
        <div className={styles.inner}>
          <div>
            <h2 id="cta-band-title" className="display-lg">{title}</h2>
            {text ? <p className={`text-lg ${styles.text}`}>{text}</p> : null}
          </div>
          <div className="btn-row">{children}</div>
        </div>
      </div>
    </section>
  );
}
