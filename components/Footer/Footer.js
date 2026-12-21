import Link from 'next/link';
import { SITE, FOOTER_LINKS } from '../../lib/site';
import EnquiryForm from '../forms/EnquiryForm';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.wordmark}>{SITE.name}</p>
            <p className={styles.tagline}>{SITE.tagline}</p>
            <ul className={styles.contact}>
              <li>
                <a className="inline-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <a className="inline-link" href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
              </li>
              <li>{SITE.location}</li>
            </ul>
          </div>

          <nav aria-label="Footer" className={styles.nav}>
            <ul className={styles.links}>
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className={styles.link}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.mailing}>
            <h2 className={styles.mailingTitle}>Join the mailing list</h2>
            <p className={styles.mailingText}>Occasional news on performances, programmes and premieres.</p>
            <EnquiryForm
              formType="mailing"
              id="mailing"
              submitLabel="Sign up"
              compact
              success={{
                title: 'You are on the list.',
                body: <p>We will email you when there is news on performances, programmes and premieres.</p>,
              }}
            />
          </div>
        </div>

        <p className={styles.legal}>
          Learn 2 Live Legacy is a programme of {SITE.companyName}, trading as Final Call Productions.
          Registered in England and Wales, company number {SITE.companyNumber}. Registered office: {SITE.registeredAddress}.
        </p>
      </div>
    </footer>
  );
}
