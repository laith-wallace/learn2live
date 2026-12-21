'use client';

import { useRef, useState } from 'react';
import styles from './VideoPlayer.module.css';

export default function VideoPlayer({ source, title, poster, captions, duration, label }) {
  const video = useRef(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  function play() {
    const player = video.current;
    setStarted(true);
    player.controls = true;
    player.focus({ preventScroll: true });
    player.play().catch(() => {
      // Leave native controls available if the browser blocks playback.
      if (player.error) setFailed(true);
    });
  }

  return (
    <div className={styles.player}>
      <video
        ref={video}
        aria-label={title}
        poster={poster}
        src={source}
        preload="none"
        playsInline
        controls={started}
        onError={() => setFailed(true)}
      >
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
      </video>
      {!started && !failed && (
        <button type="button" className={styles.play} onClick={play} aria-label={`Play ${title} (${duration})`}>
          <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="26" fill="currentColor" />
            <path fill="var(--black)" d="M21 16v20l16-10z" />
          </svg>
          {label}
          <span>{duration}</span>
        </button>
      )}
      {failed && (
        <p role="alert" className={styles.error}>
          The player couldn’t load. <a className="inline-link" href={source}>Open the video</a>
        </p>
      )}
    </div>
  );
}
