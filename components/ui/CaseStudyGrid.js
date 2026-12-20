'use client';

import { useState } from 'react';
import Link from 'next/link';
import CaseStudyCard from './CaseStudyCard';
import styles from './CaseStudyGrid.module.css';

/**
 * Case study cards with a filter by setting. Without JavaScript every
 * card shows; the filter only narrows what is already there.
 */
export default function CaseStudyGrid({ studies, settings }) {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? studies : studies.filter((s) => s.setting === filter);
  const options = [{ value: 'all', label: 'All' }, ...settings];

  return (
    <div>
      <div className={styles.filters} role="group" aria-label="Filter case studies by setting">
        {options.map((o) => {
          const count = o.value === 'all' ? studies.length : studies.filter((s) => s.setting === o.value).length;
          return (
            <button
              key={o.value}
              type="button"
              className={styles.filter}
              aria-pressed={filter === o.value}
              onClick={() => setFilter(o.value)}
            >
              {o.label} <span className={styles.count}>({count})</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} case {visible.length === 1 ? 'study' : 'studies'}
      </p>

      {visible.length ? (
        <ul className={styles.grid}>
          {visible.map((s) => (
            <li key={s.slug}>
              <CaseStudyCard study={s} />
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          {filter === 'staff-training' ? (
            <>
              <p>
                No staff training case studies are published yet. The Training page sets out what an INSET day
                covers and what it costs.
              </p>
              <Link href="/training" className="arrow-link">See Training</Link>
            </>
          ) : (
            <>
              <p>No case studies are published for this setting yet.</p>
              <button type="button" className="arrow-link" onClick={() => setFilter('all')}>
                Show all case studies
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
