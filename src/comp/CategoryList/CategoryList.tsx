/* eslint-disable @next/next/no-html-link-for-pages */

import styles from './Styles.module.css';
import BlogRow from '@/comp/BlogRow/BlogRow';
//import Link from 'next/link';

import PageNumbers from '@pagenumbers/pageNumbers';
import ResponsiveAd, {type Ad} from '@ad/ResponsiveAd'
import type {
  Category,
  Pages
} from '@/types/microcmsType';

import { AdsDatas } from '@lib/Ads'



interface CategoryPageList {
  categorySlug: string;
  categories: Category[];
  categoryData: Category;
  pages: Pages;
  pageNum: number;
  startNum: number;
  totalPages: number;
  endPages: number;
}

export default function CategoryPageList({
  categorySlug,
  categories,
  categoryData,
  pages,
  pageNum,
  startNum,
  totalPages,
  endPages
}: CategoryPageList) {

  return (
    <div className={styles.main}>
      <nav
        className={styles.categoriesArea}
        aria-label="記事カテゴリ"
      >
        <a
          className={`${styles.category} ${
            'blog' === categorySlug
              ? styles.selected
              : ''
          }`}
          href="/blog"
        >
          すべて
        </a>

        {categories.map((row) => (
          <a
            key={row.id}
            href={`/${row.slug}`}
            className={`${styles.category} ${
              row.slug === categorySlug
                ? styles.selected
                : ''
            }`}
            aria-current={
              row.slug === categorySlug
                ? 'page'
                : undefined
            }
          >
            {row.name}
          </a>
        ))}
      </nav>

      <div className={styles.pagesArea}>
        <h1 className={styles.SelectCategory}>
          {categoryData.name}のブログ: {pages.totalCount}件
        </h1>

        {pages.contents.map((row) => (
          <article key={row.id} className={styles.blogRow} >
            <BlogRow pageData={row} />
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <PageNumbers
          pageNum={pageNum}
          startNum={startNum}
          endNum={endPages}
          lastNum={totalPages}
          slug={categorySlug}
        />
      )}

      <div className={styles.PCADArea}>
        <ResponsiveAd
          ads={AdsDatas}
        />
      </div>
    </div>
  )
}