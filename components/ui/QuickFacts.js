import styles from './QuickFacts.module.css';

/**
 * Quick-facts box near the top of every programme page:
 * duration, group size, ages, format, price from.
 * items: [{ label, value }]
 */
export default function QuickFacts({ items, title = 'Quick facts' }) {
  return (
    <aside className={styles.box} aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <dl className={styles.list}>
        {items.map(({ label, value }) => (
          <div key={label} className={styles.row}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
