'use client';

import { useEffect, useRef, useState } from 'react';
import Advertisement from '@comp/Advertisement/Advertisement';
import styles from './ResponsiveAd.module.css';

import { usePathname } from 'next/navigation';



export type Ad = {
  id: string;
  width: number;
  height: number;
  device: 'pc' | 'mobile' | 'all';
  adtype: 'banner' | 'overlay'
};

type Props = {
  ads: Ad[];
};

const excludedPaths = [
  '/about',
  '/contact',
  '/terms',
  '/disclaimer',
  '/privacy',
];


export default function ResponsiveAd({ ads }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isExcluded = excludedPaths.some(
    (path) =>
      pathname === path ||
      pathname.startsWith(`${path}/`)
  );

  // 一度選択した広告を保持
  const lockedAd = useRef<Ad | null>(null);

  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    // 端末判定
    const isMobile = /Android.*Mobile|iPhone|iPod/i.test(
      navigator.userAgent
    );

    const device = isMobile ? 'mobile' : 'pc';

    // 対象端末の広告を横幅の降順に並べる
    const sortedAds = [...ads]
      .filter(
        (ad) => ad.device === device || ad.device === 'all'
      )
      .sort((a, b) => b.width - a.width);

    const update = (width: number) => {
      // 広告が未選択の場合のみ選択する
      if (!lockedAd.current) {
        const ad = sortedAds.find(
          (ad) => ad.width <= width
        );

        if (!ad) return;

        lockedAd.current = ad;
        setSelectedAd(ad);
      }

      // 選択済み広告が領域に収まるか判定
      setVisible(lockedAd.current.width <= width);
    };

    // 広告領域の横幅を監視
    const observer = new ResizeObserver(([entry]) => {
      update(entry.contentRect.width);
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, [ads]);

  useEffect(() => {
    console.log(selectedAd)
  }, [selectedAd])

  return (
    <div ref={ref} className={styles.container}>
      {(selectedAd && !isExcluded) && (
        <div
          style={{
            display: visible ? 'block' : 'none',
            width: selectedAd.width,
            height: selectedAd.height,
            flexShrink: 0,
          }}
        >
          <Advertisement
            adId={selectedAd.id}
            adtype={selectedAd.adtype}
            width={selectedAd.width}
            height={selectedAd.height}
          />
        </div>
      )}
    </div>
  );
}