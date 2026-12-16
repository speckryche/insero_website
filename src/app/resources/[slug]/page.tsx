import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getArticleSlugs } from '@/lib/articles';
import { ArticleLayout } from '@/components/article/ArticleLayout';

// Every Learn article renders with the new template
// (components/article/ArticleLayout). Articles are credited to Insero: the
// frontmatter `author` field isn't shown or used in metadata.

const SITE = 'https://insero.cloud';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const { frontmatter } = article;
  const title = frontmatter.seoTitle || frontmatter.title;
  const description = frontmatter.seoDescription || frontmatter.excerpt;
  const ogImage = frontmatter.ogImage || '/og-default.png';

  return {
    title,
    description,
    authors: [{ name: 'Insero', url: SITE }],
    alternates: { canonical: `${SITE}/resources/${frontmatter.slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE}/resources/${frontmatter.slug}`,
      type: 'article',
      publishedTime: frontmatter.date,
      modifiedTime: frontmatter.updated || frontmatter.date,
      authors: ['Insero'],
      section: frontmatter.category,
      images: [{ url: ogImage, width: 1200, height: 630, alt: frontmatter.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  return <ArticleLayout article={article} />;
}
