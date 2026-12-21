'use client';

import { useState } from 'react';
import styles from './YouTubeFacade.module.css';

/**
 * Click-to-load YouTube embed. Nothing loads from YouTube's player until
 * the visitor presses play, and the player uses youtube-nocookie.com so
 * the site keeps to essential cookies only.
 */
export default function YouTubeFacade({ videoId, title, poster }) {
  const [active, setActive] = useState(false);
  const thumbnailUrl = poster ?? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div className={styles.wrap}>
      {active ? (
        <iframe
          className={styles.iframe}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&cc_load_policy=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className={styles.facade}
          onClick={() => setActive(true)}
          style={{ backgroundImage: `url(${thumbnailUrl})` }}
        >
          <span className="sr-only">Play video: {title}</span>
          <span className={styles.overlay} aria-hidden="true" />
          <span className={styles.playBtn} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M8 5.14v14l11-7-11-7z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
