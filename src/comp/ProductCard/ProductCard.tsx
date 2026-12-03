import type { Product } from '@/types/microcmsType'
import styles from './ProductCard.module.css'

type Props = {
  product: Product
}

export default function ProductCard({ product }: Props) {
  const ads = [
    { id: 'rakuten', name: '楽天市場', html: product.rakutenAd },
    { id: 'amazon', name: 'Amazon', html: product.amazonAd },
    { id: 'yahoo', name: 'Yahoo!ショッピング', html: product.yahooAd }
  ].filter(ad => ad.html)

  if (ads.length === 0) return null

  return (
    <aside className={styles.container}>
      <span className={styles.label}>PR</span>

      <div className={styles.name}>
        {product.name}
      </div>

      {product.description && (
        <p className={styles.description}>
          {product.description}
        </p>
      )}

      <div className={styles.ads}>
        {ads.map(ad => (
          <div key={ad.id} className={styles.adItem}>
            <div className={styles.shopName}>
              {ad.name}
            </div>

            <div
              className={styles.adContent}
              dangerouslySetInnerHTML={{
                __html: ad.html ?? ''
              }}
            />
          </div>
        ))}
      </div>
    </aside>
  )
}