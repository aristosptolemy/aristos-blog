import styles from './page.module.css'
import Image from 'next/image'

import type { blogPage } from '@/types/microcmsType'


interface BlogRow {
  page: blogPage
}


export default function Thumbnail({
  page
}: BlogRow) {

  return (
    <article className={styles.thumbnailArea}>
      <Image
        src={page.eyecatch.url}
        alt=""
        width={page.eyecatch.width}
        height={page.eyecatch.height}
        className={styles.thumbnail}
        unoptimized
      />
      <div
        className={styles.thumbnailLabel}
        style={{ color: `${page?.thumbnailLabelColor}` }}
      >
        {page?.thumbnailLabel}
      </div>
    </article>
  )
}





