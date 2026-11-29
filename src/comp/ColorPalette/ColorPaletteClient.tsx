'use client'

import styles from './page.module.css'
import { useState, type CSSProperties } from 'react'
import { ColorTheme } from '@/types/microcmsType';

import CodeCopy from '@comp/CodeCopy/CodeCopy'

import ContentCopyTwoToneIcon from '@mui/icons-material/ContentCopyTwoTone';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

export type ThemeColors = {
  fieldId: 'themeColors'

  background: string
  surface: string
  surfaceRaised: string

  hover: string
  selected: string
  border: string

  text: string
  textSecondary: string
  textMuted: string

  accent: string
  accentHover: string
  onAccent: string

  success: string
  warning: string
  error: string
  info: string
}


type Props = {
  colors: ColorTheme[]
}


const colorLabels: Record<string, {
  label: string
  property: string
  description: string
}> = {
  background: {
    label: '基本背景色',
    property: 'background-color',
    description: 'ページ全体の背景'
  },
  surface: {
    label: 'コンテンツ背景色',
    property: 'background-color',
    description: 'カード・パネル・サイドバー'
  },
  surfaceRaised: {
    label: '上位レイヤー背景色',
    property: 'background-color',
    description: 'モーダル・ドロップダウン'
  },
  hover: {
    label: 'ホバー背景色',
    property: 'background-color',
    description: 'マウスオーバー時の背景'
  },
  selected: {
    label: '選択背景色',
    property: 'background-color',
    description: '選択中のメニューや項目'
  },
  border: {
    label: 'ボーダー色',
    property: 'border-color',
    description: '枠線・区切り線'
  },
  text: {
    label: 'メインテキスト色',
    property: 'color',
    description: '見出し・本文'
  },
  textSecondary: {
    label: 'セカンダリテキスト色',
    property: 'color',
    description: '説明文・補助的な文章'
  },
  textMuted: {
    label: '補足テキスト色',
    property: 'color',
    description: '日付・注釈・プレースホルダー'
  },
  accent: {
    label: 'アクセントカラー',
    property: 'color / background-color / accent-color',
    description: 'リンク・主要ボタン・強調表示'
  },
  accentHover: {
    label: 'アクセントホバー色',
    property: 'color / background-color',
    description: '主要ボタンやリンクのホバー時'
  },
  onAccent: {
    label: 'アクセント上の文字色',
    property: 'color',
    description: 'アクセントカラーを背景とする要素の文字'
  },
  success: {
    label: '成功色',
    property: 'color / background-color / border-color',
    description: '処理成功・完了通知'
  },
  warning: {
    label: '警告色',
    property: 'color / background-color / border-color',
    description: '注意事項・警告通知'
  },
  error: {
    label: 'エラー色',
    property: 'color / background-color / border-color',
    description: 'エラー通知・危険な操作'
  },
  info: {
    label: '情報色',
    property: 'color / background-color / border-color',
    description: 'お知らせ・情報通知'
  }
}



export default function ColorPaletteClient({
  colors
}: Props) {
  const [colorPattern, setColorPattern] =
    useState<ColorTheme | null>(colors[0] ?? null)

  const [selectedMenu, setSelectedMenu] = useState('ホーム')
  const [menuOpen, setMenuOpen] = useState(false)

  const selectPattern = (id: string) => {
    const targetPattern = colors.find(
      row => row.id === id
    )

    if (!targetPattern) return

    setColorPattern(targetPattern)
  }

  // カラー情報をCSS変数に変換
  const themeVariables = Object.fromEntries(
    Object.entries(colorPattern?.themeColors ?? {})
      .filter(([key]) => key !== 'fieldId')
      .map(([key, value]) => [
        `--color-${key.replace(
          /[A-Z]/g,
          char => `-${char.toLowerCase()}`
        )}`,
        value
      ])
  ) as CSSProperties


  return (
    <div className={styles.main}>
      <h1>テーマプレビュー</h1>

      {/* テーマ選択エリア */}
      <section className={styles.patterns}>
        {colors.map(row => (
          <button
            type="button"
            className={[
              styles.Pattern,
              colorPattern?.id === row.id
                ? styles.select
                : ''
            ].join(' ')}
            key={row.id}
            onClick={() => selectPattern(row.id)}
            aria-pressed={colorPattern?.id === row.id}
          >
            {row.name}
          </button>
        ))}
      </section>

      {colorPattern && (
        <>
          {/* UIプレビュー */}
          <section
            className={styles.contentBG}
            style={themeVariables}
          >
            {/* ヘッダー */}
            <header className={styles.previewHeader}>
              <strong>Sample Website</strong>

              <span className={styles.mutedText}>
                {colorPattern.name}
              </span>
            </header>

            <div className={styles.previewLayout}>

              {/* サイドバー */}
              <aside className={styles.sidebar}>
                {['ホーム', '記事一覧', '設定'].map(menu => (
                  <button
                    type="button"
                    key={menu}
                    className={[
                      styles.menuItem,
                      selectedMenu === menu
                        ? styles.selectedMenu
                        : ''
                    ].join(' ')}
                    onClick={() => setSelectedMenu(menu)}
                    aria-pressed={selectedMenu === menu}
                  >
                    {menu}
                  </button>
                ))}
              </aside>

              {/* メインコンテンツ */}
              <div className={styles.previewContent}>

                <h2>テーマプレビュー</h2>

                <p className={styles.secondaryText}>
                  背景色や文字色、操作時の色の変化を確認できます。
                </p>

                <p className={styles.mutedText}>
                  補足情報・更新日時などのテキスト
                </p>

                {/* カード */}
                <div className={styles.card}>
                  <h3>カードコンポーネント</h3>

                  <p>
                    Surfaceを使用したコンテンツ領域です。
                  </p>

                  <p className={styles.secondaryText}>
                    セカンダリテキストの表示例です。
                  </p>

                  <div className={styles.buttonArea}>
                    <button
                      type="button"
                      className={styles.primaryButton}
                    >
                      プライマリ
                    </button>

                    <button
                      type="button"
                      className={styles.secondaryButton}
                    >
                      セカンダリ
                    </button>

                    <button
                      type="button"
                      className={styles.secondaryButton}
                      disabled
                    >
                      無効
                    </button>
                  </div>
                </div>

                {/* フォーム */}
                <div className={styles.card}>
                  <h3>フォーム</h3>

                  <input
                    className={styles.input}
                    placeholder="テキストを入力"
                    aria-label="サンプル入力欄"
                  />

                  <textarea
                    className={styles.input}
                    placeholder="複数行のテキスト"
                    aria-label="サンプルテキストエリア"
                  />

                  <label className={styles.checkbox}>
                    <input type="checkbox" />
                    チェックボックス
                  </label>
                </div>

                {/* ドロップダウン */}
                <div className={styles.card}>
                  <h3>ドロップダウン</h3>

                  <div className={styles.dropdownArea}>
                    <button
                      type="button"
                      className={styles.secondaryButton}
                      onClick={() => setMenuOpen(prev => !prev)}
                      aria-expanded={menuOpen}
                    >
                      メニュー {menuOpen ? '▲' : '▼'}
                    </button>

                    {menuOpen && (
                      <div className={styles.dropdown}>
                        {['プロフィール', '設定', '閉じる'].map(
                          menu => (
                            <button
                              type="button"
                              key={menu}
                              className={styles.menuItem}
                              onClick={() => setMenuOpen(false)}
                            >
                              {menu}
                            </button>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* ステータスカラー */}
                <div className={styles.statusArea}>
                  <div className={styles.success}>
                    ✓ 成功・完了
                  </div>

                  <div className={styles.warning}>
                    △ 注意・警告
                  </div>

                  <div className={styles.error}>
                    × エラー
                  </div>

                  <div className={styles.info}>
                    ⓘ お知らせ
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* カラーコード一覧 */}
          <section className={styles.colorList}>
            {Object.entries(colorPattern?.themeColors ?? {})
              .filter(([key]) => key !== 'fieldId')
              .map(([key, value]) => (
                <div
                  key={key}
                  className={styles.colorItem}
                >
                  <div
                    className={styles.colorSample}
                    style={{ backgroundColor: value }}
                  />

                  <div className={styles.colorInfo}>
                    <strong>
                      {colorLabels[key]?.label ?? key}
                    </strong>

                    <div className={styles.colorCode}>
                      <code>{value}</code>
                      <CodeCopy
                        copy={value}
                        title='カラーコードをコピー'
                      />
                    </div>
                    

                    <code className={styles.colorProperty}>
                      {colorLabels[key]?.property}
                    </code>

                    <span className={styles.colorDescription}>
                      {colorLabels[key]?.description}
                    </span>
                  </div>
                </div>
              ))}
          </section>
        </>
      )}
    </div>
  )
}
