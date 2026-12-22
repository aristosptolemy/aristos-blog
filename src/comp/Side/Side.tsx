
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
      <h3>Categories</h3>

      <div className={styles.categories}>
        {categoryPages.map((row) => (
          <a
            key={row.id}
            href={`/${row.slug}`}
            className={styles.categoryLink}
          >
            <div className={styles.nameArea}>
              <p>{row.name}</p>
              <p>({row.count})</p>
            </div>
            ＞
          </a>
        ))}
      </div>

      <div className={styles.profileArea}>
        <Image
          src='/images/profileIcon.jpg'
          alt=""
          width={50}
          height={50}
          className={styles.profileIcon}
          unoptimized
        />
        <p className={styles.Name}>
          {name}
        </p>
        
      </div>

      <p className={styles.Introduction}>
        {Introduction}
      </p>
      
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


