import { compile, run } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { Callout } from '@/components/mdx/Callout';
import { Comparison } from '@/components/mdx/Comparison';
import { ArticleCTA } from '@/components/mdx/ArticleCTA';
import { ArticleFAQ } from '@/components/mdx/ArticleFAQ';
import { GuideDownload } from '@/components/mdx/GuideDownload';

const components = {
  Callout,
  Comparison,
  CTA: ArticleCTA,
  FAQ: ArticleFAQ,
  GuideDownload,
};

export type MdxComponents = typeof components;
export type Heading = { id: string; text: string };

type HastNode = { type: string; tagName?: string; value?: string; properties?: { id?: unknown }; children?: HastNode[] };
const textOf = (n: HastNode): string => (n.type === 'text' ? n.value ?? '' : (n.children ?? []).map(textOf).join(''));

/**
 * Records every h2's id and text, after rehype-slug has set the ids, so a
 * table of contents links to exactly the ids in the rendered page.
 */
const collectH2 = (out: Heading[]) => () => (tree: HastNode) => {
  const walk = (n: HastNode) => {
    if (n.type === 'element' && n.tagName === 'h2' && typeof n.properties?.id === 'string') {
      out.push({ id: n.properties.id, text: textOf(n).trim() });
    }
    (n.children ?? []).forEach(walk);
  };
  walk(tree);
};

type Options = {
  /** Replace some or all of the MDX components (the new article template does). */
  components?: Partial<MdxComponents>;
  /** Filled with the article's h2s, in order. */
  headings?: Heading[];
};

export async function renderMDX(source: string, options: Options = {}) {
  const compiled = await compile(source, {
    outputFormat: 'function-body',
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      ...(options.headings ? [collectH2(options.headings)] : []),
      [rehypeAutolinkHeadings, { behavior: 'wrap' }],
    ],
  });

  const { default: MDXContent } = await run(String(compiled), {
    ...runtime,
    baseUrl: import.meta.url,
  });

  return <MDXContent components={{ ...components, ...options.components }} />;
}
