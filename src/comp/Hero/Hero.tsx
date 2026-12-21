import styles from './page.module.css'
import Image from 'next/image';

import {
  Introduction
} from '@lib/CommonData'

export default function Hero() {
  return (
    <section className={styles.main}>
      <div className={styles.HeroArea}>
        <div className={styles.image}>
          <Image
            src='/images/blogLogo.png'
            alt=""
            width={100}
            height={100}
            className={styles.profileIcon}
            unoptimized
          />
        </div>

        <div className={styles.aboutCopy}>
          <div className={styles.kicker}>このブログについて</div>
          <h2 className={styles.aboutTitle}>つくったもの、使ったもの、遊んだもの。</h2>
          <p className={styles.introduction}>{Introduction}</p>
        </div>        
      </div>
    </section>
  )
}





