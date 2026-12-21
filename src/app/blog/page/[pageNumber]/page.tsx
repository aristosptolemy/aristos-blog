
import {
  getPages,
  getAllCategories
} from '@/lib/microcms';

import {
  notFound, permanentRedirect
} from 'next/navigation';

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


export async function generateStaticParams() {
  const pages = await getPages();
  
  const params: { pageNumber: string }[] = [];

  const totalPages = Math.ceil(pages.totalCount / pages.limit)
  for (let i = 2; i <= totalPages; i++) {
    params.push({
      pageNumber: String(i),
    });
  }
  return params;
}



export default async function CategoryPaginatedPage({
  params,
}: {
  params: Promise<{
    pageNumber: string;
  }>;
}) {
  const { pageNumber } = await params;
  const currentPage = Number(pageNumber);

  // 数値でない、または1未満の場合は404
  if (currentPage === 1) {
    permanentRedirect('/blog');
  }

  if (Number.isNaN(currentPage) || currentPage < 2) {
    notFound();
  }



  const pages = await getPages('', currentPage);
  const categories = await getAllCategories()
  // 記事が0件、または存在しないページ番号なら404
  const totalPages = Math.ceil(pages.totalCount / pages.limit);

  if (pages.totalCount === 0 || currentPage > totalPages) {
    notFound();
  }

  const startNum = currentPage - 2 <= 0 ? 1 : currentPage - 2
  const endPages = Math.min(startNum + 2, totalPages)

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
      pages={pages}
      pageNum={currentPage}
      startNum={startNum}
      totalPages={totalPages}
      endPages={endPages}
    />
  );
}
