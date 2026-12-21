import type { Metadata } from 'next';
import { SITE_CONFIG } from '@config/site';
import {
  notFound,
  permanentRedirect
 } from 'next/navigation';
import CategoryPageList from '@comp/CategoryList/CategoryList';
import { getCategoryPageData } from '@lib/categoryPage';

import {
  getAllCategories,
  getTopCategorySections
} from '@/lib/microcms';

type Props = {
  params: Promise<{
    categorySlug: string;
    pageNumber: string;
  }>;
};

// 静的パラメータの生成
export async function generateStaticParams() {
  const categories = await getTopCategorySections();

  const params: {
    categorySlug: string;
    pageNumber: string;
  }[] = [];

  for (const category of categories) {
    const totalPages = Math.ceil(
      category.count / category.limit
    );

    for (let i = 2; i <= totalPages; i++) {
      params.push({
        categorySlug: category.slug,
        pageNumber: String(i),
      });
    }
  }

  return params;
}

// メタデータの生成
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { categorySlug, pageNumber } = await params;

  const categories = await getAllCategories();

  const category = categories.find(
    (row) => row.slug === categorySlug
  );

  if (!category) {
    return {
      title: 'カテゴリが見つかりません',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title =
    `${category.name}の記事一覧（${pageNumber}ページ目）`;

  const description = category.description?.trim()
    || `${SITE_CONFIG.name}の${category.name}に関する記事一覧です。`;

  const path = `/${categorySlug}/page/${pageNumber}`;

  return {
    title,
    description,

    alternates: {
      canonical: path,
    },

    openGraph: {
      type: 'website',
      title,
      description,
      url: `${SITE_CONFIG.url}${path}`,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
    },

    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

// ページコンポーネント
export default async function CategoryPaginatedPage({
  params,
}: Props) {
  const { categorySlug, pageNumber } = await params;

  const currentPage = Number(pageNumber);

  if (currentPage === 1) {
    permanentRedirect(`/${categorySlug}`);
  }

  if (!Number.isInteger(currentPage) || currentPage < 2) {
    notFound();
  }

  const data = await getCategoryPageData(
    categorySlug,
    currentPage
  );

  return <CategoryPageList {...data} />;
}