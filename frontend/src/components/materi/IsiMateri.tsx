'use client';

import { Children, isValidElement, useState, type ReactElement, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { Check, Copy } from 'lucide-react';
import Aset, { type NamaAset } from '@/components/aset/Aset';
import Coba, { type BahasaCoba } from './Coba';
import CekPaham from './CekPaham';

const teksDari = (n: ReactNode): string =>
  Children.toArray(n)
    .map((c) => (isValidElement(c) ? teksDari((c.props as { children?: ReactNode }).children) : String(c)))
    .join('');

export const buatId = (judul: string) =>
  judul.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

const NAMA_BAHASA: Record<string, string> = {
  html: 'HTML', css: 'CSS', js: 'JavaScript', javascript: 'JavaScript', python: 'Python', py: 'Python',
  java: 'Java', sql: 'SQL', bash: 'Terminal', text: 'Hasil', prompt: 'Prompt',
};

export function KotakKode({ bahasa, kode, children }: { bahasa: string; kode: string; children: ReactNode }) {
  const [tersalin, setTersalin] = useState(false);
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(kode);
      setTersalin(true);
      setTimeout(() => setTersalin(false), 1800);
    } catch {
      /* clipboard ditolak browser: teks tetap bisa diblok manual */
    }
  };
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border-[3px] border-black bg-[#1B1B1B]">
      <div className="flex items-center justify-between border-b border-white/20 px-4 py-2 text-sm text-white">
        <span className="font-semibold">{NAMA_BAHASA[bahasa] ?? 'Kode'}</span>
        <button type="button" onClick={salin} className="flex items-center gap-1.5 rounded-md px-2 py-1 hover:bg-white/15">
          {tersalin ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {tersalin ? 'Tersalin' : 'Salin'}
        </button>
      </div>
      <pre className={`p-4 font-code text-[15px] leading-7 text-[#F5EBD3] ${bahasa === 'prompt' ? 'whitespace-pre-wrap' : 'overflow-x-auto'}`}>{children}</pre>
    </div>
  );
}

const KOTAK: Record<string, { judul: string; warna: string; aset: NamaAset }> = {
  TUJUAN: { judul: 'Setelah ini kamu bisa', warna: 'bg-[#FFE9A8]', aset: 'robot-lambai' },
  TIPS: { judul: 'Tips', warna: 'bg-[#C9F2D6]', aset: 'robot-senang' },
  AWAS: { judul: 'Sering keliru', warna: 'bg-[#FFD3D3]', aset: 'seru' },
  INGAT: { judul: 'Intinya', warna: 'bg-[#E3D9FF]', aset: 'otak' },
  TANTANGAN: { judul: 'Tantangan', warna: 'bg-[#FFD9A8]', aset: 'piala' },
};

const komponen: Components = {
  h1: ({ children }) => <h2 id={buatId(teksDari(children))}>{children}</h2>,
  h2: ({ children }) => <h2 id={buatId(teksDari(children))}>{children}</h2>,
  h3: ({ children }) => <h3 id={buatId(teksDari(children))}>{children}</h3>,
  a: ({ href, children }) => (
    <a href={href} {...(href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
  ),
  table: ({ children }) => (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border-[3px] border-black bg-white">
      <table className="w-full min-w-[28rem] text-left text-base [&_td]:border-t [&_td]:border-black/15 [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_th]:bg-[#FFE9A8] [&_th]:px-4 [&_th]:py-3">{children}</table>
    </div>
  ),
  blockquote: ({ children }) => {
    const isi = Children.toArray(children).filter((c) => typeof c !== 'string' || c.trim());
    const pertama = isi[0];
    const tanda = isValidElement(pertama) ? teksDari((pertama.props as any).children).match(/^\[!(\w+)\]\s*/) : null;
    const gaya = tanda && KOTAK[tanda[1]];
    if (!gaya || !isValidElement(pertama)) return <blockquote>{children}</blockquote>;
    const anak = Children.toArray((pertama.props as any).children);
    if (typeof anak[0] === 'string') anak[0] = anak[0].replace(/^\[!\w+\]\s*/, '');
    const kosong = !teksDari(anak).trim();
    return (
      <aside className={`my-7 flex gap-4 rounded-2xl border-[3px] border-black p-5 ${gaya.warna}`}>
        <Aset nama={gaya.aset} className="!my-0 hidden h-16 w-16 shrink-0 object-contain sm:block" />
        <div className="min-w-0 flex-1 [&>*:last-child]:!mb-0 [&>p]:!mt-1 [&>ul]:!mt-1">
          <p className="!my-0 font-display text-xl uppercase leading-tight tracking-wide text-black">{gaya.judul}</p>
          {!kosong && <p>{anak}</p>}
          {isi.slice(1)}
        </div>
      </aside>
    );
  },
  pre: ({ children }) => {
    const kode = Children.toArray(children).find(isValidElement) as ReactElement<{ className?: string; children?: ReactNode }> | undefined;
    const teks = teksDari(kode?.props.children).replace(/\n$/, '');
    if (!teks.trim()) return null;
    const bahasa = kode?.props.className?.match(/language-([\w-]+)/)?.[1] ?? '';
    if (bahasa === 'cek') return <CekPaham key={teks} sumber={teks} />;
    if (bahasa.endsWith('-coba')) return <Coba key={teks} bahasa={bahasa.replace('-coba', '') as BahasaCoba} awal={teks} />;
    return <KotakKode bahasa={bahasa} kode={teks}>{children}</KotakKode>;
  },
};

const POLOS = ['cek', 'html-coba', 'python-coba', 'sql-coba', 'prompt', 'text'];

export default function IsiMateri({ isi }: { isi: string }) {
  return (
    <div className="prose prose-lg max-w-[46rem] text-[#1A1A1A] prose-headings:scroll-mt-28 prose-headings:text-black prose-h2:mt-12 prose-h2:text-[1.7rem] prose-a:font-semibold prose-a:text-[#1556A6] prose-code:rounded prose-code:bg-[#FFE9A8] prose-code:px-1.5 prose-code:py-0.5 prose-code:font-code prose-code:text-[0.88em] prose-code:font-medium prose-code:before:content-none prose-code:after:content-none prose-li:my-1 marker:text-black">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeHighlight, { plainText: POLOS, detect: false }]]} components={komponen}>
        {isi}
      </ReactMarkdown>
    </div>
  );
}

/** Judul bagian untuk daftar isi. Baris di dalam blok kode dilewati. */
export function ambilDaftarIsi(isi: string) {
  let dalamKode = false;
  const daftar: { id: string; judul: string }[] = [];
  for (const baris of isi.split('\n')) {
    if (baris.trimStart().startsWith('```')) dalamKode = !dalamKode;
    const m = !dalamKode && baris.match(/^#{1,2}\s+(.+)/);
    if (m) {
      const judul = m[1].replace(/[*`]/g, '').trim();
      daftar.push({ id: buatId(judul), judul });
    }
  }
  return daftar;
}

export const menitBaca = (isi: string) => Math.max(3, Math.round(isi.split(/\s+/).length / 110));
