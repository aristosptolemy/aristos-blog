// src/comp/TableOfContents/TableOfContents.tsx

import type { TocItem } from '@lib/generateToc';
import styles from './TableOfContents.module.css';

export default function TableOfContents({
  toc,
}: {
  toc: TocItem[];
}) {
  if (toc.length === 0) return null;

  return (
    <nav className={styles.toc} aria-label="目次">
      <div className={styles.title}>目次</div>

      <ol className={styles.list}>
        {toc.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}