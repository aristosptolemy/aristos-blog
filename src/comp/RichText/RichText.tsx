import parse, {
  Element,
  domToReact,
  type DOMNode,
  type HTMLReactParserOptions
} from 'html-react-parser'

import { textContent } from 'domutils'

import CodeCopy from '@comp/CodeCopy/CodeCopy'
import type { Product } from '@/types/microcmsType'
import ProductCard from '@comp/ProductCard/ProductCard'

import styles from './RichText.module.css'

type Props = {
  content: string
  products?: Product[]
}

export default function RichText({
  content,
  products = []
}: Props) {
  const options: HTMLReactParserOptions = {
    replace: node => {
      if (!(node instanceof Element)) return

      // 商品カードを検出
      if (node.name === 'p') {
        const text = textContent(node).trim()

        const match = text.match(
          /^\[product:([a-zA-Z0-9_-]+)\]$/
        )

        if (match) {
          const slug = match[1]

          const product = products.find(
            product => product.slug === slug
          )

          if (product) {
            return <ProductCard product={product} />
          }
        }
      }

      // コードブロックを検出
      if (node.name === 'pre') {
        const code = textContent(node)

        return (
          <div className={styles.codeBlock}>
            <div className={styles.codeHeader}>
              <CodeCopy
                copy={code}
                title="コードをコピー"
              />
            </div>

            <pre {...node.attribs}>
              {domToReact(
                node.children as DOMNode[],
                options
              )}
            </pre>
          </div>
        )
      }
    }
  }

  return (
    <div className={styles.richText}>
      {parse(content, options)}
    </div>
  )
}