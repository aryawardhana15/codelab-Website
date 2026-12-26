'use client';

import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { KotakKode } from '@/components/materi/IsiMateri';

const teksDari = (n: ReactNode): string =>
  Children.toArray(n)
    .map((c) => (isValidElement(c) ? teksDari((c.props as { children?: ReactNode }).children) : String(c)))
    .join('');

const Judul = ({ children }: { children?: ReactNode }) => <p className="!mb-1 !mt-4 text-[1.05em] font-bold">{children}</p>;

const komponen: Components = {
  h1: Judul, h2: Judul, h3: Judul, h4: Judul, h5: Judul, h6: Judul,
  hr: () => null,
  img: () => null,
  a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
  table: ({ children }) => (
    <div className="not-prose my-4 overflow-x-auto rounded-xl border-2 border-black bg-white">
      <table className="w-full min-w-[20rem] text-left [&_td]:border-t [&_td]:border-black/15 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_th]:bg-[#FFE9A8] [&_th]:px-3 [&_th]:py-2">{children}</table>
    </div>
  ),
  pre: ({ children }) => {
    const kode = Children.toArray(children).find(isValidElement) as ReactElement<{ className?: string; children?: ReactNode }> | undefined;
    const teks = teksDari(kode?.props.children).replace(/\n$/, '');
    if (!teks.trim()) return null;
    return <KotakKode bahasa={kode?.props.className?.match(/language-([\w-]+)/)?.[1] ?? ''} kode={teks}>{children}</KotakKode>;
  },
};

/** Teks Markdown dari tutor AI, ditampilkan rapi tanpa simbol mentah. */
export default function JawabanTutor({ isi }: { isi: string }) {
  return (
    <div className="prose max-w-none break-words text-[1.05rem] leading-[1.7] text-[#1A1A1A] prose-p:my-3 prose-a:font-semibold prose-a:text-[#1556A6] prose-strong:text-black prose-code:rounded prose-code:bg-[#FFE9A8] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-code prose-code:text-[0.88em] prose-code:font-medium prose-code:before:content-none prose-code:after:content-none prose-ol:my-3 prose-ul:my-3 prose-li:my-1.5 marker:font-bold marker:text-black [&>*:first-child]:!mt-0 [&>*:last-child]:!mb-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeHighlight, { plainText: ['text', 'prompt'], detect: false }]]} components={komponen}>
        {isi}
      </ReactMarkdown>
    </div>
  );
}
