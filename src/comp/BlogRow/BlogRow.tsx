import styles from './page.module.css'
//import Image from 'next/image';
import Thumbnail from '@comp/Thumbnail/Thumbnail'

import type { blogPage } from '@/types/microcmsType'


interface BlogRow {
  pageData: blogPage
}

export default function BlogRow({
  pageData
}: BlogRow) {

  return (
    <article className={styles.main}>
      <a
        className={styles.pageItem}
        href={`/${pageData.category.slug}/${pageData.slug}`}
      >
        <div className={styles.thumbnailArea}>
          <Thumbnail page={pageData}/>
        </div>
        
        <div className={styles.titleArea}>
          <div className={styles.publishedArea}>
            <span className={styles.publishedTitle}>公開日:</span>
            <div className={styles.createdAt}>
              <time
                dateTime={pageData.publishedAt}
                className={styles.createdAt}
              >
                {new Date(pageData.publishedAt).toLocaleDateString('ja-JP', {
                  timeZone: 'Asia/Tokyo',
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                }).replaceAll('/', '.')}
              </time>
            </div>

          </div>
          <h3 className={styles.title}>{pageData.title}</h3>
        </div>
      </a>
    </article>
  )
}







