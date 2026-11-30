//import Link from "next/link";
import styles from "./page.module.css";
import {
  getTopCategorySections
} from '@/lib/microcms';

import Image from 'next/image'

import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import ResponsiveAd, {type Ad} from '@ad/ResponsiveAd'

import BlogRow from '@/comp/BlogRow/BlogRow';

import { Fragment } from 'react';

const adDatas: Ad[] = [
  {
    id: '0148654ac25f07f917555c1d2c92fffa',
    width: 728,
    height: 90,
    device: 'pc',
  },
  {
    id: '5bb9d2b6c05a676f52365b7e2f6c572b',
    width: 300,
    height: 250,
    device: 'pc',
  },
  {
    id: '795ed5af4a8256552c601e8827fcb9b6',
    width: 320,
    height: 50,
    device: 'mobile',
  },
]

export default async function Home() {
  const categoryPages = await getTopCategorySections()

  return (
    <div className={styles.page}>
      <div className={styles.category}>
        {categoryPages.map((row) => (
          <Fragment key={row.id}>
            {row.posts.length !== 0 && (
              <section
                key={row.id}
                className={styles.blogsArea}
              >
                <div className={styles.categoryNameArea}>
                  <h2 className={styles.categoryName}>{row.name}</h2>
                  <a
                    className={styles.slug}
                    href={`/${row.slug}`}
                  >
                    記事一覧へ
                    <ArrowForwardIosIcon sx={{ fontSize: '1.25rem' }}/>
                  </a>
                </div>

                <div
                  className={styles.pagesSP}
                >
                  {row.posts.slice(0, 5).map((page) => (
                    <article className={styles.blogRow} key={page.id}>
                      <BlogRow pageData={page} />
                    </article>
                  ))}
                </div>

                <div className={styles.pages}>
                  {row.posts.slice(0, 5).map((page) => (
                    <article key={page.id}>
                      <a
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
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </Fragment>
        ))}
      </div>

      <div className={styles.PCADArea}>
        <ResponsiveAd
          ads={adDatas}
        />
      </div>
    </div>
  );
}