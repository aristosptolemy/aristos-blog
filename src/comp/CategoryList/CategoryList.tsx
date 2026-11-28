
import styles from './Styles.module.css';
import BlogRow from '@/comp/BlogRow/BlogRow';
import Link from 'next/link';

import PageNumbers from '@pagenumbers/pageNumbers';

import type {
  Category,
  Pages
} from '@/types/microcmsType';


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
        <Link
          className={styles.category}
          href="/blog"
        >
          すべて
        </Link>

        {categories.map((row) => (
          <Link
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
          </Link>
        ))}
      </nav>

      <div className={styles.pagesArea}>
        <h1 className={styles.SelectCategory}>
          {categoryData.name}のブログ: {pages.totalCount}件
        </h1>

        {pages.contents.map((row) => (
          <div key={row.id}>
            <BlogRow pageData={row} />
          </div>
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
    </div>
  )
}