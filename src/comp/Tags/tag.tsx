import styles from './tag.module.css'

import type { Tag } from '@/types/microcmsType'

interface TagType {
  data: Tag;
}

export default function Tag({
  data
}: TagType) {
  return (
    <span className={styles.tagName}>
      #{data.tagName}
    </span>
  )
}



