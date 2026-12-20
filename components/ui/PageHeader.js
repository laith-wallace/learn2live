import styles from './PageHeader.module.css';

/**
 * Top of every inner page: H1, one lede paragraph, optional buttons.
 * `aside` takes an image or a quick-facts box shown beside the text.
 */
export default function PageHeader({ title, lede, children, aside, note }) {
  return (
    <header className={styles.header}>
      <div className={`container ${aside ? styles.split : ''}`}>
        <div className={styles.text}>
          {note ? <p className={styles.note}>{note}</p> : null}
          <h1 className="display-xl">{title}</h1>
          {lede ? <p className={`text-lg ${styles.lede}`}>{lede}</p> : null}
          {children ? <div className={styles.actions}>{children}</div> : null}
        </div>
        {aside ? <div className={styles.aside}>{aside}</div> : null}
      </div>
    </header>
  );
}
