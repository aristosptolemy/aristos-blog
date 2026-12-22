// src/comp/TableOfContents/TableOfContents.tsx
'use client'

import { useEffect, useState } from 'react';
import type { TocItem } from '@lib/generateToc';
import styles from './TableOfContents.module.css';

const ACTIVE_OFFSET = 100;


export default function TableOfContents({
  toc,
}: {
  toc: TocItem[];
}) {
  

  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (toc.length === 0) return;

    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0) return;

    let frameId: number | null = null;

    const updateActiveHeading = () => {
      // ページ最下部に到達したら最後の見出しをハイライト
      const isBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (isBottom) {
        setActiveId(headings[headings.length - 1].id);
        return;
      }

      // 判定ラインより上にある最後の見出しを現在地とする
      let currentId = '';
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= ACTIVE_OFFSET) {
         currentId = heading.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const onScroll = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        updateActiveHeading();
        frameId = null;
      });
    };

    // 初期表示時の現在地を反映
    updateActiveHeading();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId !== null) {
       window.cancelAnimationFrame(frameId);
      }
    };
  }, [toc]);

  if (toc.length === 0) return null;

  return (
    <nav className={styles.toc} aria-label="目次">
      <div className={styles.title}>目次</div>

      <ol className={styles.list}>
        {toc.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id} className={isActive ? styles.activeItem : undefined}>
              <a
                href={`#${item.id}`}
                className={isActive ? styles.activeLink : undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}