'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, RotateCcw, X } from 'lucide-react';
import api from '@/lib/api';
import Aset from '@/components/aset/Aset';
import JawabanTutor from './JawabanTutor';

export interface Pesan {
  dari: 'siswa' | 'tutor';
  teks: string;
  kutipan?: string;
  saran?: string[];
}

const PEMBUKA = [
  'Jelaskan dengan bahasa paling sederhana',
  'Kasih contoh dari kehidupan sehari-hari',
  'Apa yang sering keliru di materi ini?',
  'Ringkas jadi tiga poin',
];
const PEMBUKA_KUTIPAN = ['Maksudnya apa?', 'Kasih contohnya', 'Kenapa bisa begitu?'];

/** Kutipan tampil sebagai teks biasa, tanpa tanda Markdown. */
const polos = (t: string) => t.replace(/```\w*/g, ' ').replace(/[*`#]/g, '').replace(/\s+/g, ' ').trim();

interface Props {
  materi: string;
  pesan: Pesan[];
  ubahPesan: (p: Pesan[]) => void;
  kutipan: string;
  hapusKutipan: () => void;
  /** Pertanyaan kiriman dari tab Latihan, langsung dikirim. */
  titipan: Pesan | null;
  terimaTitipan: () => void;
}

export default function Diskusi({ materi, pesan, ubahPesan, kutipan, hapusKutipan, titipan, terimaTitipan }: Props) {
  const [ketikan, setKetikan] = useState('');
  const [menunggu, setMenunggu] = useState(false);
  const [galat, setGalat] = useState('');
  const kotak = useRef<HTMLTextAreaElement>(null);
  const daftar = useRef<HTMLDivElement>(null);
  const pertanyaanAkhir = useRef<HTMLDivElement>(null);
  const idxSiswaAkhir = pesan.map((p) => p.dari).lastIndexOf('siswa');

  // Pertanyaan terbaru digeser ke atas, supaya jawabannya terbaca dari awal.
  useEffect(() => {
    const d = daftar.current;
    const p = pertanyaanAkhir.current;
    if (d && p) d.scrollTo({ top: p.offsetTop - 12, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [idxSiswaAkhir, menunggu]);

  useEffect(() => {
    if (matchMedia('(min-width: 1024px)').matches) kotak.current?.focus({ preventScroll: true });
  }, [kutipan]);

  useEffect(() => {
    const k = kotak.current;
    if (!k) return;
    k.style.height = 'auto';
    k.style.height = `${Math.min(k.scrollHeight, 140)}px`;
  }, [ketikan]);

  const minta = async (riwayat: Pesan[]) => {
    const akhir = riwayat[riwayat.length - 1];
    setGalat('');
    setMenunggu(true);
    try {
      const { data } = await api.post('/ai/chat', {
        message: akhir.teks,
        kutipan: akhir.kutipan,
        materialContent: materi,
        history: riwayat.slice(0, -1).slice(-6).map((p) => ({ role: p.dari === 'siswa' ? 'user' : 'assistant', content: p.teks })),
      });
      ubahPesan([...riwayat, { dari: 'tutor', teks: data.data.response, saran: data.data.saran ?? [] }]);
    } catch (e: any) {
      setGalat(e.response?.data?.message || 'Koneksi terputus. Cek internetmu, lalu coba lagi.');
    } finally {
      setMenunggu(false);
    }
  };

  const ajukan = (p: Pesan) => {
    // Pertanyaan yang gagal dijawab diganti, tidak ditumpuk.
    const dasar = galat && pesan[pesan.length - 1]?.dari === 'siswa' ? pesan.slice(0, -1) : pesan;
    const baru = [...dasar, p];
    ubahPesan(baru);
    void minta(baru);
  };

  const kirim = (teks: string) => {
    const t = teks.trim();
    if (!t || menunggu) return;
    ajukan({ dari: 'siswa', teks: t, ...(kutipan ? { kutipan } : {}) });
    setKetikan('');
    hapusKutipan();
  };

  const sudahDititipkan = useRef(false);
  useEffect(() => {
    if (!titipan || sudahDititipkan.current) return;
    sudahDititipkan.current = true;
    terimaTitipan();
    ajukan(titipan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [titipan]);

  const terakhir = pesan[pesan.length - 1];
  const saran = !menunggu && !galat && terakhir?.dari === 'tutor' ? [...new Set([...(terakhir.saran ?? []), 'Jelaskan lebih sederhana'])] : [];
  const pil = 'rounded-xl border-2 border-black bg-white px-3.5 py-2 text-left text-[0.95rem] font-semibold leading-snug hover:bg-[#FFE9A8]';

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div ref={daftar} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5" aria-live="polite">
        {pesan.length === 0 && (
          <div>
            <div className="flex items-end gap-3">
              <Aset nama="robot-lambai" className="w-24 shrink-0" />
              <p className="mb-2 rounded-2xl rounded-bl-none border-2 border-black bg-white px-4 py-3 text-[1.05rem] leading-relaxed">
                {kutipan ? 'Bagian itu mau dibahas dari mana?' : 'Bagian mana yang masih bikin bingung?'}
              </p>
            </div>
            <div className="mt-5 grid gap-2">
              {(kutipan ? PEMBUKA_KUTIPAN : PEMBUKA).map((t) => (
                <button key={t} type="button" onClick={() => kirim(t)} className={pil}>{t}</button>
              ))}
            </div>
            {!kutipan && <p className="mt-5 leading-relaxed text-black/75">Bisa juga blok kalimat di materi, lalu klik "Tanya bagian ini".</p>}
          </div>
        )}

        <div className="space-y-5">
          {pesan.map((p, i) =>
            p.dari === 'siswa' ? (
              <div key={i} ref={i === idxSiswaAkhir ? pertanyaanAkhir : undefined} className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-none bg-black px-4 py-3 text-[1.05rem] leading-relaxed text-white">
                {p.kutipan && <p className="mb-2 line-clamp-3 border-l-[3px] border-[#FFC52E] pl-3 text-[0.95rem] text-white/85">{polos(p.kutipan)}</p>}
                <p className="whitespace-pre-wrap break-words">{p.teks}</p>
              </div>
            ) : (
              <div key={i} className="rounded-2xl rounded-tl-none border-2 border-black bg-white px-4 py-4">
                <JawabanTutor isi={p.teks} />
              </div>
            ),
          )}
          {menunggu && (
            <div className="flex items-center gap-3" role="status">
              <Aset nama="robot-baca" className="w-14 shrink-0" />
              <span className="font-semibold">Sebentar, aku baca materinya dulu</span>
            </div>
          )}
          {galat && !menunggu && (
            <div className="rounded-2xl border-2 border-black bg-[#FFD3D3] px-4 py-3" role="alert">
              <p>{galat}</p>
              {terakhir?.dari === 'siswa' && (
                <button type="button" onClick={() => void minta(pesan)} className="mt-2 inline-flex items-center gap-1.5 rounded-lg border-2 border-black bg-white px-3 py-1.5 font-semibold">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> Coba lagi
                </button>
              )}
            </div>
          )}
          {saran.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {saran.map((s) => (
                <button key={s} type="button" onClick={() => kirim(s)} className={pil}>{s}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); kirim(ketikan); }}
        className="shrink-0 border-t-[3px] border-black bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4"
      >
        {kutipan && (
          <div className="mb-2 flex items-start gap-2 rounded-xl bg-[#FFE9A8] px-3 py-2 text-[0.95rem] leading-snug">
            <p className="line-clamp-2 flex-1"><span className="font-bold">Tentang: </span>{kutipan}</p>
            <button type="button" onClick={hapusKutipan} aria-label="Hapus kutipan" className="rounded p-0.5 hover:bg-black/10"><X className="h-4 w-4" /></button>
          </div>
        )}
        <div className="flex items-end gap-2">
          <textarea
            ref={kotak}
            rows={1}
            value={ketikan}
            maxLength={2000}
            onChange={(e) => setKetikan(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); kirim(ketikan); }
            }}
            placeholder="Tulis pertanyaanmu"
            aria-label="Pertanyaan untuk tutor AI"
            className="min-h-[3rem] flex-1 resize-none rounded-xl border-2 border-black bg-krem px-3.5 py-2.5 text-[1.05rem] leading-normal placeholder:text-black/55 focus:outline-none focus:ring-4 focus:ring-[#FFC52E]"
          />
          <button type="submit" disabled={!ketikan.trim() || menunggu} aria-label="Kirim pertanyaan" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-[#FFC52E] hover:bg-[#FFB800] disabled:bg-black/10">
            <ArrowUp className="h-6 w-6" strokeWidth={2.5} />
          </button>
        </div>
      </form>
    </div>
  );
}
