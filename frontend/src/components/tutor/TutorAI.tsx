'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import Aset from '@/components/aset/Aset';
import Diskusi, { type Pesan } from './Diskusi';
import Latihan, { LATIHAN_BARU, type KeadaanLatihan } from './Latihan';

export const ID_ISI_MATERI = 'isi-materi';

interface Props {
  materiId: number;
  materi: string;
  terbuka: boolean;
  ubahTerbuka: (b: boolean) => void;
}

interface Simpanan { pesan: Pesan[]; latihan: KeadaanLatihan }

const kunci = (id: number) => `tutor-${id}`;
function muat(id: number): Simpanan {
  try {
    const s = JSON.parse(sessionStorage.getItem(kunci(id)) || 'null');
    if (s?.pesan && s?.latihan) return s;
  } catch { /* penyimpanan browser tidak tersedia: mulai dari kosong */ }
  return { pesan: [], latihan: LATIHAN_BARU };
}

/** Kalimat yang sedang diblok siswa di dalam materi. */
function useBlokan() {
  const [teks, setTeks] = useState('');
  useEffect(() => {
    const baca = () => {
      const s = getSelection();
      const wadah = document.getElementById(ID_ISI_MATERI);
      const isi = s && !s.isCollapsed && wadah?.contains(s.anchorNode) && wadah.contains(s.focusNode) ? s.toString().replace(/\s+/g, ' ').trim() : '';
      setTeks(isi.length >= 4 ? isi.slice(0, 600) : '');
    };
    document.addEventListener('selectionchange', baca);
    return () => document.removeEventListener('selectionchange', baca);
  }, []);
  return teks;
}

/** Tutor AI di samping materi. Pasang key={materiId} supaya obrolan tiap materi terpisah. */
export default function TutorAI({ materiId, materi, terbuka, ubahTerbuka }: Props) {
  const [mode, setMode] = useState<'diskusi' | 'latihan'>('diskusi');
  const [{ pesan, latihan }, setSimpanan] = useState<Simpanan>(() => muat(materiId));
  const [kutipan, setKutipan] = useState('');
  const [titipan, setTitipan] = useState<Pesan | null>(null);
  const blokan = useBlokan();
  const panel = useRef<HTMLElement>(null);
  const pembuka = useRef<HTMLButtonElement>(null);
  const pernahTerbuka = useRef(false);

  useEffect(() => {
    try { sessionStorage.setItem(kunci(materiId), JSON.stringify({ pesan, latihan })); } catch { /* tidak wajib tersimpan */ }
  }, [materiId, pesan, latihan]);

  const tutup = useCallback(() => ubahTerbuka(false), [ubahTerbuka]);

  useEffect(() => {
    if (!terbuka) {
      if (pernahTerbuka.current) pembuka.current?.focus({ preventScroll: true });
      return;
    }
    pernahTerbuka.current = true;
    if (!panel.current?.contains(document.activeElement)) panel.current?.focus({ preventScroll: true });
    const tombol = (e: KeyboardEvent) => e.key === 'Escape' && tutup();
    document.addEventListener('keydown', tombol);
    // Di HP panelnya menutupi layar, jadi halaman di belakang tidak ikut tergulir.
    const hp = !matchMedia('(min-width: 1024px)').matches;
    if (hp) document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', tombol);
      if (hp) document.body.style.overflow = '';
    };
  }, [terbuka, tutup]);

  const buka = () => {
    if (blokan) {
      setKutipan(blokan);
      setMode('diskusi');
      getSelection()?.removeAllRanges();
    }
    ubahTerbuka(true);
  };

  const tab = (id: typeof mode, nama: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={mode === id}
      onClick={() => setMode(id)}
      className={`rounded-lg px-3.5 py-1.5 font-bold ${mode === id ? 'bg-black text-white' : 'hover:bg-black/10'}`}
    >
      {nama}
    </button>
  );

  return (
    <>
      {(!terbuka || blokan) && (
        <button
          ref={pembuka}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={buka}
          className={`tombol fixed bottom-5 right-5 z-[45] !px-4 !py-2 !pr-5 ${blokan ? 'bg-white' : 'bg-[#FFC52E]'} ${terbuka ? 'hidden lg:right-[31rem] lg:inline-flex' : ''}`}
        >
          <Aset nama="robot-senang" className="-my-3 mr-2 w-12" />
          {blokan ? 'Tanya bagian ini' : 'Tanya tutor AI'}
        </button>
      )}

      {terbuka && (
        <aside
          ref={panel}
          tabIndex={-1}
          role="dialog"
          aria-label="Tutor AI"
          className="fixed inset-0 z-[60] flex flex-col bg-[#FFF6DC] outline-none animate-fade-in motion-reduce:animate-none lg:left-auto lg:w-[29.5rem] lg:border-l-[3px] lg:border-black"
        >
          <header className="flex shrink-0 items-center gap-2 border-b-[3px] border-black bg-[#FFC52E] px-3 py-2.5 sm:px-4">
            <h2 className="mr-auto font-display text-2xl uppercase leading-none tracking-wide">Tutor AI</h2>
            <div role="tablist" aria-label="Pilih kegiatan" className="flex rounded-xl border-2 border-black bg-white p-0.5">
              {tab('diskusi', 'Diskusi')}
              {tab('latihan', 'Latihan')}
            </div>
            {mode === 'diskusi' && pesan.length > 0 && (
              <button type="button" onClick={() => setSimpanan((s) => ({ ...s, pesan: [] }))} aria-label="Mulai obrolan baru" title="Mulai obrolan baru" className="rounded-lg p-2 hover:bg-black/10">
                <RotateCcw className="h-5 w-5" />
              </button>
            )}
            <button type="button" onClick={tutup} aria-label="Tutup tutor AI" className="rounded-lg p-2 hover:bg-black/10">
              <X className="h-6 w-6" />
            </button>
          </header>

          {mode === 'diskusi' ? (
            <Diskusi
              materi={materi}
              pesan={pesan}
              ubahPesan={(p) => setSimpanan((s) => ({ ...s, pesan: p }))}
              kutipan={kutipan}
              hapusKutipan={() => setKutipan('')}
              titipan={titipan}
              terimaTitipan={() => setTitipan(null)}
            />
          ) : (
            <Latihan
              materi={materi}
              keadaan={latihan}
              ubah={(l) => setSimpanan((s) => ({ ...s, latihan: l }))}
              bahas={(p) => { setKutipan(''); setTitipan(p); setMode('diskusi'); }}
            />
          )}
        </aside>
      )}
    </>
  );
}
