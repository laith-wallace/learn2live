import Image from 'next/image';
import VideoPlayer from './ui/VideoPlayer';
import styles from './BbcInterview.module.css';

export default function BbcInterview() {
  return (
    <section className={styles.feature} id="bbc-interview" aria-labelledby="bbc-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <Image className={styles.logo} src="/logos/bbc.svg" alt="BBC" width={98} height={28} />
          <h2 id="bbc-title" className="display-lg">A father’s voice on knife crime</h2>
          <p>Jermaine speaks to the BBC about losing his son and why he believes preventing knife crime starts with how young people value life.</p>
        </div>
        <VideoPlayer
          source="/Jermaine%20BBC%20interview.mp4"
          title="BBC News report featuring Jermaine Wong"
          poster="/images/jermaine-bbc-interview.webp"
          captions="/jermaine-bbc-interview.vtt"
          duration="2:59"
          label="Watch the report"
        />
      </div>
    </section>
  );
}
