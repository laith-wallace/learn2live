'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import styles from './BbcInterview.module.css';

const source = '/Jermaine%20BBC%20interview.mp4';

export default function BbcInterview() {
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
    <section className={styles.feature} id="bbc-interview" aria-labelledby="bbc-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <Image className={styles.logo} src="/logos/bbc.svg" alt="BBC" width={98} height={28} />
          <h2 id="bbc-title" className="display-lg">A father’s voice on knife crime</h2>
          <p>Jermaine speaks to the BBC about losing his son and why he believes preventing knife crime starts with how young people value life.</p>
        </div>
        <div className={styles.player}>
          <video
            ref={video}
            aria-label="BBC News report featuring Jermaine Wong"
            poster="/images/jermaine-bbc-interview.webp"
            src={source}
            preload="none"
            playsInline
            controls={started}
            onError={() => setFailed(true)}
          >
            <track kind="captions" src="/jermaine-bbc-interview.vtt" srcLang="en" label="English" />
          </video>
          {!started && !failed && (
            <button type="button" className={styles.play} onClick={play} aria-label="Play BBC News report, 2 minutes 59 seconds">
              <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="26" fill="currentColor" />
                <path fill="var(--black)" d="M21 16v20l16-10z" />
              </svg>
              Watch the report
              <span>2:59</span>
            </button>
          )}
          {failed && (
            <p role="alert" className={styles.error}>
              The player couldn’t load. <a className="inline-link" href={source}>Open the BBC report</a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
