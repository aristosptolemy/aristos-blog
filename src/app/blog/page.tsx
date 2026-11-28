
import {
  getPages,
  getAllCategories
} from '@/lib/microcms';

import CategoryPageList from '@comp/CategoryList/CategoryList'

import type { Metadata } from 'next';
import { SITE_CONFIG } from '@config/site';

const title = '記事一覧';
const description =
  'Logtsumu-blogの記事一覧です。Web開発やプログラミング、PC・ガジェットのレビュー、ゲームの検証、趣味に関する記事などを掲載しています。';

export const metadata: Metadata = {
  title,
  description,

  alternates: {
    canonical: '/blog',
  },

  openGraph: {
    type: 'website',
    title,
    description,
    url: `${SITE_CONFIG.url}/blog`,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
  },

  twitter: {
    card: 'summary',
    title,
    description,
  },
};

export default async function Blogs() {
  const Pages = await getPages()
  const categories = await getAllCategories()

  // 記事が0件、または存在しないページ番号なら404
  const totalPages = Math.ceil(Pages.totalCount / Pages.limit);
  
  const endPages = totalPages <= 3 ? totalPages : 3

  const categoryData = {
    id: '',
    name: 'すべて',
    slug: 'blog',
    description
  }

  return (
    <CategoryPageList
      categorySlug='blog'
      categories={categories}
      categoryData={categoryData}
      pages={Pages}
      pageNum={1}
      startNum={1}
      totalPages={totalPages}
      endPages={endPages}
    />
  )
}










