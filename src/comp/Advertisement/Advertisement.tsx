'use client';

import { useEffect, useRef } from 'react';

type AdMaxEntry = {
  admax_id: string;
  type: 'banner' | 'overlay';
};

declare global {
  interface Window {
    admaxads?: AdMaxEntry[];
  }
}

type Props = {
  adId: string;
  adtype: 'banner' | 'overlay';
  width: number;
  height: number;
};

export default function Advertisement({
  adId,
  adtype,
  width,
  height,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;

    if (!container) return;

    // 広告要素の生成
    const ad = document.createElement('div');

    ad.className = 'admax-ads';
    ad.dataset.admaxId = adId;
    ad.style.display = 'inline-block';
    ad.style.width = `${width}px`;
    ad.style.height = `${height}px`;

    container.appendChild(ad);

    const script = document.createElement('script');

    script.src = 'https://adm.shinobi.jp/st/t.js';
    script.async = true;
    script.charset = 'utf-8';

    const entry: AdMaxEntry = {
      admax_id: adId,
      type: adtype,
    };

    // Strict Modeによる即時クリーンアップを考慮
    const timer = window.setTimeout(() => {
      window.admaxads ??= [];

      window.admaxads.push(entry);


      script.onload = () => {
        console.log('[AdMax] 読み込み成功:', adId);
      };

      script.onerror = () => {
        console.error('[AdMax] 読み込み失敗:', adId);
      };

      container.appendChild(script);
    }, 100);

    return () => {
      window.clearTimeout(timer);

      // 自分が登録した広告情報のみ削除
      if (Array.isArray(window.admaxads)) {
        const index = window.admaxads.indexOf(entry);

        if (index !== -1) {
          window.admaxads.splice(index, 1);
        }
      }

      script.remove();
      ad.remove();
    };
  }, [adId, width, height]);

  return (
    <div
      ref={ref}
      style={{
        width,
        height,
      }}
    />
  );
}













