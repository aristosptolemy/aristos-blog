import Link from "next/link";
import styles from "./page.module.css";
import {
  getTopCategorySections
} from '@/lib/microcms';

import Image from 'next/image'

import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';


export default async function Home() {
  const categoryPages = await getTopCategorySections()

  return (
    <div className={styles.page}>
      <div className={styles.category}>
        {categoryPages.map((row) => (
          <section
            key={row.id}
            className={styles.blogsArea}
          >
            <div className={styles.categoryNameArea}>
              <h2 className={styles.categoryName}>{row.name}</h2>
              <Link
                className={styles.slug}
                href={`/${row.slug}`}
              >
                記事一覧へ
                <ArrowForwardIosIcon sx={{ fontSize: '1.25rem' }}/>
              </Link>
            </div>

            <div className={styles.pages}>
              {row.posts.slice(0, 5).map((page) => (
                <article key={page.id}>
                  <Link
                    className={styles.pageItem}
                    href={`/${row.slug}/${page.slug}`}
                  >
                    <div className={styles.thumbnailArea}>
                      <Image
                        src={page.eyecatch.url}
                        alt=""
                        width={page.eyecatch.width}
                        height={page.eyecatch.height}
                        className={styles.thumbnail}
                        unoptimized
                      />                      
                    </div>
                    
                    <div className={styles.titles}>
                      <h3 className={styles.title}>{page.title}</h3>
                      
                      <div className={styles.publishedArea}>
                        <span className={styles.publishedTitle}>公開日:</span>
                        <time
                          dateTime={page.publishedAt}
                          className={styles.publishedAt}
                        >
                          {new Date(page.publishedAt).toLocaleDateString('ja-JP', {
                            timeZone: 'Asia/Tokyo',
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                          }).replaceAll('/', '-')}
                        </time>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}