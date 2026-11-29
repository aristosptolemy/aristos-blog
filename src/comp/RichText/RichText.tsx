import parse, {
  Element,
  domToReact,
  type DOMNode,
  type HTMLReactParserOptions
} from 'html-react-parser'

import { textContent } from 'domutils'

import CodeCopy from '@comp/CodeCopy/CodeCopy'
import styles from './RichText.module.css'

type Props = {
  content: string
}

export default function RichText({ content }: Props) {
  const options: HTMLReactParserOptions = {
    replace: node => {
      if (!(node instanceof Element)) return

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