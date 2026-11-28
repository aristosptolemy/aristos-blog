import {
  getAllCategories,
  getPages
} from '@/lib/microcms';

import { notFound } from 'next/navigation';

export async function getCategoryPageData(
  categorySlug: string,
  currentPage: number = 1
) {
  if (!Number.isInteger(currentPage) || currentPage < 1) {
    notFound();
  }

  const categories = await getAllCategories();

  const categoryData = categories.find(
    (row) => row.slug === categorySlug
  );

  if (!categoryData) notFound();

  const pages = await getPages(
    categoryData.id,
    currentPage
  );

  const totalPages = Math.ceil(
    pages.totalCount / pages.limit
  );

  if (currentPage > Math.max(1, totalPages)) {
    notFound();
  }

  return {
    categorySlug,
    categories,
    categoryData,
    pages,
    pageNum: currentPage,
    startNum: Math.max(1, currentPage - 2),
    totalPages,
    endPages: Math.min(totalPages, 3),
  };
}