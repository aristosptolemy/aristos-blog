import type { Metadata } from 'next';
import { getAllCategories } from '@/lib/microcms';
import { SITE_CONFIG } from '@config/site';
import CategoryPageList from '@comp/CategoryList/CategoryList'
import { getCategoryPageData } from '@lib/categoryPage'

type Props = {
  params: Promise<{
    categorySlug: string;
  }>;
};

// 静的パラメータの生成
export async function generateStaticParams() {
  const categories = await getAllCategories();

  return categories.map((category) => ({
    categorySlug: category.slug,
  }));
}

// メタデータの生成
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { categorySlug } = await params;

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

  const title = `${category.name}の記事一覧`;
  const description = category.description?.trim()
    || `${SITE_CONFIG.name}の${category.name}に関する記事一覧です。`;

  return {
    title,
    description,

    alternates: {
      canonical: `/${categorySlug}`,
    },

    openGraph: {
      type: 'website',
      title,
      description,
      url: `${SITE_CONFIG.url}/${categorySlug}`,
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



export default async function CategoryPage({
  params,
}: Props) {
  const { categorySlug } = await params;

  const data = await getCategoryPageData(
    categorySlug,
    1
  );

  return <CategoryPageList {...data} />;
}