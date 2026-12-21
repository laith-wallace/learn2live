import Image from 'next/image';
import styles from './PageHeader.module.css';

export default function PageHeader({ title, lede, children, aside, note, photo, landscape, detail }) {
  const layout = photo ? styles.feature : aside ? styles.split : styles.compact;
  return (
    <header className={styles.header}>
      <div className={`container ${layout}`}>
        <div className={styles.text}>
          {note && <p className="kicker">{note}</p>}
          <h1 className={`display-xl ${detail ? styles.detail : styles.title}`}>{title}</h1>
          {lede && <p className={`text-lg ${styles.lede}`}>{lede}</p>}
          {children && <div className={`btn-row ${styles.actions}`}>{children}</div>}
        </div>
        {photo && (
          <div className={landscape ? styles.landscape : styles.photo}>
            <Image src={photo} alt="" fill priority sizes="(max-width: 800px) 100vw, 600px" />
          </div>
        )}
        {aside && <div>{aside}</div>}
      </div>
    </header>
  );
}
