//import Link from "next/link";
import styles from "./page.module.css";
import {
  getTopCategorySections,
  getPages
} from '@/lib/microcms';

//import Image from 'next/image'

import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import ResponsiveAd from '@ad/ResponsiveAd'

import BlogRow from '@/comp/BlogRow/BlogRow';

//import { Fragment } from 'react';

import { AdsDatas } from '@lib/Ads'

//import Thumbnail from '@comp/Thumbnail/Thumbnail'
import Hero from '@comp/Hero/Hero'




export default async function Home() {
  //const categoryPages = await getTopCategorySections()
  const Pages = await getPages()

  return (
    <div className={styles.page}>
      <div>
        <Hero/>
      </div>

      <div className={styles.category}>
        <section
          className={styles.blogsArea}
        >
          <div className={styles.categoryNameArea}>
            <h2 className={styles.categoryName}>新着記事</h2>
            <a
              className={styles.slug}
              href={`/blog`}
              aria-label={`すべての記事一覧`}
            >
              もっと見る
              <ArrowForwardIosIcon sx={{ fontSize: '1.25rem' }}/>
            </a>
          </div>
          <ul
            className={styles.pagesSP}
          >
            {Pages.contents.slice(0,8).map((page) => (
              <li className={styles.blogRow} key={page.id}>
                <BlogRow pageData={page} />
              </li>
            ))}
          </ul>

        </section>
      </div>


      <div className={styles.PCADArea}>
        <ResponsiveAd
          ads={AdsDatas}
        />
      </div>
    </div>
  );
}