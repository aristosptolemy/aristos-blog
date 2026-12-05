import styles from './page.module.css'
import Image from 'next/image'

import type { blogPage } from '@/types/microcmsType'

interface BlogRow {
  page: blogPage
}

export default function Thumbnail({ page }: BlogRow) {
  const { eyecatch, thumbnailLabel, thumbnailLabelColor } = page
  console.log(page)

  // 1200x630 の比率(約1.9:1)のまま縮小して取得
  const src = `${eyecatch.url}?w=320&h=168`

  return (
    <article className={styles.thumbnailArea}>
      <Image
        src={src}
        alt=""
        width={160}
        height={84}
        className={styles.thumbnail}
        unoptimized
      />
      {thumbnailLabel && (
        <span className={styles.thumbnailLabel} style={{color: `${thumbnailLabelColor}`}}>{thumbnailLabel}</span>
      )}
    </article>
  )
}



