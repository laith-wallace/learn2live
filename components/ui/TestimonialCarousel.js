'use client';

import { useId, useRef, useState } from 'react';
import Quote from './Quote';
import styles from './TestimonialCarousel.module.css';

export default function TestimonialCarousel({ quotes, title = 'What people say' }) {
  const headingId = useId();
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const count = quotes.length;
  if (!count) return null;

  const active = index % count;
  const quote = quotes[active];

  function move(step) {
    setIndex((current) => (current + step + count) % count);
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  function endSwipe(event) {
    if (!start.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.current.clientX;
    const dy = touch.clientY - start.current.clientY;
    start.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <section aria-labelledby={headingId} aria-roledescription="carousel" onKeyDown={onKeyDown}>
      <div className={styles.header}>
        <h2 className="display-lg" id={headingId}>{title}</h2>
        {count > 1 && (
          <div className={styles.controls}>
            <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}>←</button>
            <span aria-hidden="true"><strong>{String(active + 1).padStart(2, '0')}</strong> / {String(count).padStart(2, '0')}</span>
            <button type="button" aria-label="Next testimonial" onClick={() => move(1)}>→</button>
          </div>
        )}
      </div>
      <div
        aria-live="polite"
        aria-atomic="true"
        onTouchStart={(event) => { start.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={endSwipe}
      >
        <span className="sr-only">Testimonial {active + 1} of {count}</span>
        <Quote {...quote} size={quote.text.length > 400 ? 'md' : 'lg'} />
      </div>
      {count > 1 && (
        <div className={styles.picker}>
          {quotes.map((item, i) => (
            <button
              key={item.text}
              type="button"
              aria-label={`Show testimonial from ${item.name}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
