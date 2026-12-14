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

/**
 * N-31: keep "SD-WAN" on one line. Phones were breaking it at the hyphen
 * ("SD-" / "WAN"). Wraps each one in a text node in a nowrap span; strings
 * passed as component props (Comparison, FAQ) aren't text nodes and are left
 * alone.
 */
type HNode = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: HNode[] };
const rehypeNoBreakTerms = () => (tree: HNode) => {
  const walk = (node: HNode) => {
    if (!node.children || node.tagName === 'code' || node.tagName === 'pre') return;
    node.children = node.children.flatMap((c) => {
      if (c.type !== 'text' || !c.value?.includes('SD-WAN')) {
        walk(c);
        return [c];
      }
      return c.value.split(/(SD-WAN)/).filter(Boolean).map((part) =>
        part === 'SD-WAN'
          ? { type: 'element', tagName: 'span', properties: { className: ['whitespace-nowrap'] }, children: [{ type: 'text', value: part }] }
          : { type: 'text', value: part },
      );
    });
  };
  walk(tree);
};

export async function renderMDX(source: string, options: Options = {}) {
  const compiled = await compile(source, {
    outputFormat: 'function-body',
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      ...(options.headings ? [collectH2(options.headings)] : []),
      [rehypeAutolinkHeadings, { behavior: 'wrap' }],
      rehypeNoBreakTerms,
    ],
  });

  const { default: MDXContent } = await run(String(compiled), {
    ...runtime,
    baseUrl: import.meta.url,
  });

  return <MDXContent components={{ ...components, ...options.components }} />;
}
