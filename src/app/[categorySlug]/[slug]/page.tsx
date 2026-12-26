import styles from './page.module.css'
import type { Metadata } from 'next';
import {
  getPostBySlug,
  getLatestPages,
} from '@/lib/microcms';


import { notFound } from 'next/navigation';
import Link from 'next/link';

import CommentWrapper from '@comp/Comment/CommentWrapper'

import { SITE_CONFIG } from '@config/site';

import ColorPalette from '@comp/ColorPalette/ColorPalette'

import RichText from '@comp/RichText/RichText'

import ResponsiveAd, {type Ad} from '@ad/ResponsiveAd'

import { AdsDatas } from '@lib/Ads'

import { generateToc } from '@/lib/generateToc';
import TableOfContents from '@comp/TableOfContents/TableOfContents';

import Tag from '@comp/Tags/tag'

import BlogRow from '@/comp/BlogRow/BlogRow';


import Side from '@comp/Side/Side'


const adDatas: Ad[] = AdsDatas



type Props = {
  params: Promise<{
    categorySlug: string;
    slug: string;
  }>;
};

// 1. 動的メタデータ（タイトルやOGPの設定）
const BASE_URL = SITE_CONFIG.url;

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { categorySlug, slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || post.category.slug !== categorySlug) {
    return {
      title: '記事が見つかりません',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = `${BASE_URL}/${categorySlug}/${slug}`;

  return {
    title: post.title,
    description: post.description,

    // 正規URL
    alternates: {
      canonical: url,
    },

    // OGP
    openGraph: {
      type: 'article',
      title: post.title,
      url,
      siteName: 'Logtsumu Blog',
      locale: 'ja_JP',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: post.eyecatch
        ? [
            {
              url: post.eyecatch.url,
              alt: post.title,
            },
          ]
        : [],
    },

    // Twitterカード
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      images: post.eyecatch
        ? [post.eyecatch.url]
        : [],
    },
  };
}


export default async function Page({
  params,
}: {
  params: Promise<{
    slug: string;
    categorySlug: string;
  }>;
}) {

  const { categorySlug, slug } = await params;
  const page = await getPostBySlug(slug);


  if (!page) {
    notFound();
  }

  if (page.category.slug !== categorySlug) {
    notFound();
  }

  const { html, toc } = generateToc(page.content ?? '');

  const publishedAt = new Date(page.publishedAt).toLocaleDateString('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).replaceAll('/', '.')

  const lastUpdate = new Date(page.updatedAt).toLocaleDateString('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).replaceAll('/', '.')

  const articleUrl = `${BASE_URL}/${categorySlug}/${slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    description: page.description,

    headline: page.title,
    url: articleUrl,

    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },

    image: page.eyecatch
      ? [page.eyecatch.url]
      : undefined,

    datePublished: page.publishedAt,
    dateModified: page.updatedAt,

    author: {
      '@type': 'Person',
      name: 'アリストス',
      url: `${BASE_URL}/about`,
    },

    publisher: {
      '@type': 'Organization',
      name: 'Logtsumu Blog',
      url: BASE_URL,
    },

    articleSection: page.category.name,
    inLanguage: 'ja',
  };

  const pages = await getLatestPages(page.category.id, page.id)

  const Tags = page.tag

  return (
    <div className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <article className={styles.content}>
        <div className={styles.mainContent}>

          <div className={styles.topArea}>
            <div className={styles.linkList}>
              <Link
                href='/'
                className={styles.link}
              >ホーム</Link>
              ＞
              <Link
                href={`/${page.category.slug}`}
                className={styles.link}
              >{page.category.name}</Link>
              ＞
            </div>
          </div>
          
          <h1 className={styles.Title}>
            {page.title}
          </h1>

          <div className={styles.dates}>
            
            <div className={styles.updateArea}>
              <div className={styles.updateLabel}>
                公開:
              </div>
              <time className={styles.updatedAt}>
                {publishedAt}
              </time>
            </div>
            <p>/</p>
            <div className={styles.updateArea}>
              <div className={styles.updateLabel}>
                更新:
              </div>
              <time className={styles.updatedAt}>
                {lastUpdate}
              </time>
            </div>
          </div>
          

          {(page.products?.length ?? 0) > 0 && (
            <p className={styles.affiliateNotice}>
              本記事にはアフィリエイト広告が含まれています。
            </p>
          )}

          <TableOfContents toc={toc} />


          <div className={styles.ContentArea}>
            {page.content && (
              <RichText content={page.content} products={page.products} />
            )}
          </div>

          {slug == 'web-color-palette' && (
            <ColorPalette/>
          )}

          <div className={styles.TagsArea}>
            {Tags.map((row) => (
              <Tag key={row.id} data={row}/>
            ))}
          </div>

          {pages.length !== 0 && (
            <section aria-labelledby="related-heading" className={styles.RelatedArticles}>
              <h2 id="related-heading">関連記事</h2>
              <ul className={styles.list}>
                {pages.map((row) => (
                  <li key={row.id} className={styles.li}>
                    <BlogRow pageData={row} />
                  </li>
                ))}
              </ul>
            </section>
          )}

        </div>
        
        <div className={styles.tableOfContentsArea}>
          <Side/>
          <div className={styles.tableOfContents}>
            <TableOfContents toc={toc} />
          </div>
        </div>
        
      </article>




      <div className={styles.PCADArea}>
        <ResponsiveAd
          ads={adDatas}
        />
      </div>

      <CommentWrapper id={page.id} />
    </div>
  )
}






