'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import styles from './EventGallery.module.css';

const photos = [
  {
    src: '/jermaine wong amy ludlow.jpg',
    caption: 'Jermaine Wong with Dr Amy Ludlow, Chief Executive of SHiFT',
    alt: 'Amy and Jermaine smiling together in front of a wood-panelled wall',
  },
  {
    src: '/jermaine wong jacob dunn.jpg',
    caption: 'Jermaine Wong with Jacob Dunn',
    alt: 'Jacob and Jermaine posing together at the event',
  },
  {
    src: '/images/restoration-revolution-group.jpeg',
    caption: 'A group photo at The Restoration Revolution',
    alt: 'Six people looking down towards the camera beneath a painted dome',
  },
];

export default function EventGallery() {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  function show(index) {
    const next = (index + photos.length) % photos.length;
    track.current.scrollTo({ left: next * track.current.clientWidth });
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  }

  return (
    <section id="gallery" className="section" aria-labelledby="gallery-title" aria-roledescription="carousel" onKeyDown={onKeyDown}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.heading}>
          <p className="kicker">Photo gallery</p>
          <h2 className="display-lg" id="gallery-title">The Restoration Revolution</h2>
        </div>
        <div
          className={styles.track}
          ref={track}
          tabIndex={0}
          role="group"
          aria-label="Event photos"
          onScroll={({ currentTarget }) => {
            const index = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
            setActive(Math.max(0, Math.min(index, photos.length - 1)));
          }}
        >
          {photos.map((photo) => (
            <Image key={photo.src} src={photo.src} alt={photo.alt} width={1200} height={1599}
              sizes="(max-width: 760px) 90vw, (max-width: 1040px) 42vw, 440px" />
          ))}
        </div>
        <div className={styles.details}>
          <p className={styles.caption} aria-live="polite" aria-atomic="true">
            <span className="sr-only">Photo {active + 1} of {photos.length}. </span>
            {photos[active].caption}
          </p>
          <div className={styles.thumbs}>
            {photos.map((photo, index) => (
              <button key={photo.src} type="button" aria-label={`Show photo ${index + 1}: ${photo.caption}`}
                aria-current={active === index ? 'true' : undefined} onClick={() => show(index)}>
                <Image src={photo.src} width={80} height={106} alt="" />
              </button>
            ))}
          </div>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous photo" onClick={() => show(active - 1)}>
              <span aria-hidden="true">←</span>
            </button>
            <span aria-hidden="true"><strong>0{active + 1}</strong> / 0{photos.length}</span>
            <button type="button" aria-label="Next photo" onClick={() => show(active + 1)}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
