import Image from 'next/image';
import { PARTNER_LOGOS } from '../../lib/site';
import styles from './LogoStrip.module.css';

/** Greyscale logos in one row, each linking to the organisation's site. */
export default function LogoStrip({ title = "Organisations we've worked with" }) {
  return (
    <div className={styles.strip}>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {PARTNER_LOGOS.map(({ name, href, logo }) => (
          <li key={name}>
            <a
              href={href}
              className={styles.item}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} (opens in a new tab)`}
            >
              {logo ? (
                <Image
                  src={logo.src}
                  alt={name}
                  width={logo.width}
                  height={logo.height}
                  className={styles.logo}
                  sizes="160px"
                />
              ) : (
                <span className={styles.wordmark}>{name}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
