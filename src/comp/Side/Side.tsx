
import styles from './page.module.css'
import Image from 'next/image';
import { getTopCategorySections } from '@/lib/microcms';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import ResponsiveAd from '@ad/ResponsiveAd'

import {
  name,
  Introduction
} from '@lib/CommonData'


export default async function Side() {
  const categoryPages = await getTopCategorySections()

  return (
    <aside className={styles.main}>
      <div className={styles.profileArea}>
        <Image
          src='/images/profileIcon.jpg'
          alt=""
          width={50}
          height={50}
          className={styles.profileIcon}
          unoptimized
        />
        <div className={styles.Name}>
          {name}
        </div>
        
      </div>
      <div className={styles.Introduction}>
        {Introduction}
      </div>
      <div className={styles.categories}>
        {categoryPages.map((row) => (
          <a
            key={row.id}
            href={`/${row.slug}`}
            className={styles.categoryLink}
          >
            <div className={styles.nameArea}>
              <div>{row.name}</div>
              <div>({row.count})</div>
            </div>
            <ArrowForwardIosIcon/>
          </a>
        ))}
      </div>
      <div className={styles.PCADArea}>
        <ResponsiveAd
          ads={[
            {
              id: "fd690341df50d566e4fc0b6fe19ee749",
              width: 160,
              height: 600,
              device: 'pc',
              adtype: 'banner'
            }
          ]}
        />
      </div>
    </aside>
  )
}


