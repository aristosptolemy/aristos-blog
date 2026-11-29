/* eslint-disable @next/next/no-html-link-for-pages */

import styles from './Header.module.css'
import { getAllCategories } from '@lib/microcms'
import HeaderNav from './HeaderNav'

export default async function Header() {
  const categories = await getAllCategories()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          Logtsumu-blog
        </a>

        <HeaderNav categories={categories} />
      </div>
    </header>
  )
}