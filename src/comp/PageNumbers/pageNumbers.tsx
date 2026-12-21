import styles from './page.module.css'
import Link from "next/link";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';


interface PageNumbers {
  pageNum: number;
  startNum: number;
  endNum: number;
  lastNum: number;
  slug: string;
}


export default function PageNumbers({
  pageNum,
  startNum,
  endNum,
  lastNum,
  slug
}: PageNumbers) {
  const pages = []
  for (let i = startNum; i < endNum + 1; i ++) {
    const nowRe = i == pageNum
    pages.push({
      page: i,
      now: nowRe
    })
  }




  return (
    <div className={styles.main}>
      <div className={styles.firstPage}>
        {pageNum - 1 >= 1 && (
          <Link
            className={styles.PageArea}
            href={`/${slug}/page/${pageNum - 1}`}
          >
            ＜
          </Link>
        )}
      </div>

      {pageNum - 1 > 1 && (
        <div className={styles.pagesArea}>
          <Link
            className={`${styles.PageArea} ${styles.PageLink}`}
            href={`/${slug}`}
          >
            1
          </Link>
          <p>...</p>
        </div>
      )}

      <div className={styles.pagesArea}>
        {pageNum - 1 >= 1 && (
          <Link
            className={`${styles.PageArea} ${styles.PageLink}`}
            href={`/${slug}/page/${pageNum - 1}`}
          >
            {pageNum - 1}
          </Link>
        )}

        <span className={styles.PageArea}>
          {pageNum}
        </span>

        {pageNum + 1 <= lastNum && (
          <Link
            className={`${styles.PageArea} ${styles.PageLink}`}
            href={`/${slug}/page/${String(pageNum + 1)}`}
          >
            {pageNum + 1}
          </Link>
        )}

      </div>

      {pageNum + 1 < lastNum && (
        <div className={styles.pagesArea}>
          <p>...</p>
          <Link
            className={`${styles.PageArea} ${styles.PageLink}`}
            href={`/${slug}/page/${lastNum}`}
          >
            {lastNum}
          </Link>
        </div>
      )}

      <div className={styles.firstPage}>
        {pageNum + 1 <= lastNum && (
          <Link
            className={`${styles.PageArea} ${styles.PageLink}`}
            href={`/${slug}/page/${pageNum + 1}`}
          >
            ＞
          </Link>
        )}
      </div>
    </div>
  )
}






