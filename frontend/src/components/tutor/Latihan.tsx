'use client';

import { useState } from 'react';
import { Check, Lightbulb, Wrench } from 'lucide-react';
import api from '@/lib/api';
import Aset from '@/components/aset/Aset';
import JawabanTutor from './JawabanTutor';
import type { Pesan } from './Diskusi';

type Tingkat = 'gampang' | 'sedang' | 'menantang';
interface Hasil { score: number; feedback: string; benar: string[]; perbaiki: string[]; correctAnswer: string }
export interface KeadaanLatihan {
  tingkat: Tingkat;
  soal: string;
  petunjuk: string;
  lihatPetunjuk: boolean;
  jawaban: string;
  hasil: Hasil | null;
  riwayat: string[];
}
export const LATIHAN_BARU: KeadaanLatihan = { tingkat: 'sedang', soal: '', petunjuk: '', lihatPetunjuk: false, jawaban: '', hasil: null, riwayat: [] };

const TINGKAT: { id: Tingkat; nama: string; isi: string }[] = [
  { id: 'gampang', nama: 'Gampang', isi: 'Cek satu konsep dasar' },
  { id: 'sedang', nama: 'Sedang', isi: 'Pakai konsepnya di situasi baru' },
  { id: 'menantang', nama: 'Menantang', isi: 'Studi kasus kecil' },
];

const penilaian = (n: number) =>
  n >= 90 ? { judul: 'Mantap, tepat!', warna: 'bg-[#C9F2D6]', aset: 'robot-piala' as const }
  : n >= 70 ? { judul: 'Sudah benar intinya', warna: 'bg-[#C9F2D6]', aset: 'robot-senang' as const }
  : n >= 40 ? { judul: 'Sebagian sudah benar', warna: 'bg-[#FFE9A8]', aset: 'robot-lambai' as const }
  : { judul: 'Belum tepat, coba lagi', warna: 'bg-[#FFD9A8]', aset: 'robot-baca' as const };

interface Props {
  materi: string;
  keadaan: KeadaanLatihan;
  ubah: (k: KeadaanLatihan) => void;
  bahas: (p: Pesan) => void;
}

export default function Latihan({ materi, keadaan: k, ubah, bahas }: Props) {
  const [sibuk, setSibuk] = useState<'' | 'soal' | 'nilai'>('');
  const [galat, setGalat] = useState('');
  const pesanGalat = (e: any) => setGalat(e.response?.data?.message || 'Koneksi terputus. Cek internetmu, lalu coba lagi.');

  const buatSoal = async () => {
    setSibuk('soal');
    setGalat('');
    try {
      const { data } = await api.post('/ai/practice/generate', { materialContent: materi, tingkat: k.tingkat, sebelumnya: k.riwayat });
      const { question, hint = '' } = data.data;
      ubah({ ...LATIHAN_BARU, tingkat: k.tingkat, soal: question, petunjuk: hint, riwayat: [...k.riwayat, question].slice(-5) });
    } catch (e) { pesanGalat(e); } finally { setSibuk(''); }
  };

  const nilai = async () => {
    if (!k.jawaban.trim()) { setGalat('Tulis jawabanmu dulu, singkat juga tidak apa-apa.'); return; }
    setSibuk('nilai');
    setGalat('');
    try {
      const { data } = await api.post('/ai/practice/evaluate', { question: k.soal, answer: k.jawaban, materialContent: materi });
      ubah({ ...k, hasil: { ...data.data, benar: data.data.benar ?? [], perbaiki: data.data.perbaiki ?? [] } });
    } catch (e) { pesanGalat(e); } finally { setSibuk(''); }
  };

  const kotakGalat = galat && <p role="alert" className="mt-4 rounded-xl border-2 border-black bg-[#FFD3D3] px-4 py-3">{galat}</p>;
  const tombolPutih = 'rounded-xl border-2 border-black bg-white px-4 py-2.5 font-bold hover:bg-[#FFE9A8] disabled:opacity-60';

  if (!k.soal) {
    return (
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-5">
        <Aset nama="otak" className="mx-auto w-32" />
        <h3 className="mt-4 text-center text-2xl font-bold">Latihan satu soal</h3>
        <p className="mx-auto mt-1 max-w-sm text-center text-[1.05rem] leading-relaxed">Soalnya dibuat dari materi ini. Jawabanmu langsung dinilai dan dijelaskan.</p>
        <fieldset className="mt-6">
          <legend className="font-bold">Pilih tingkatnya</legend>
          <div className="mt-2 grid gap-2">
            {TINGKAT.map((t) => (
              <label key={t.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 border-black px-4 py-3 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[#FFC52E] ${k.tingkat === t.id ? 'bg-[#FFC52E]' : 'bg-white hover:bg-[#FFF1D2]'}`}>
                <input type="radio" name="tingkat" className="h-4 w-4 accent-black" checked={k.tingkat === t.id} onChange={() => ubah({ ...k, tingkat: t.id })} />
                <span><span className="block font-bold leading-tight">{t.nama}</span><span className="text-[0.95rem]">{t.isi}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
        {kotakGalat}
        <button type="button" onClick={buatSoal} disabled={!!sibuk} className="tombol mt-5 w-full bg-[#1FA971] text-lg !text-white disabled:opacity-70">{sibuk ? 'Menyusun soal' : 'Buat soal'}</button>
      </div>
    );
  }

  const n = k.hasil && penilaian(k.hasil.score);
  return (
    <div key={k.hasil ? 'hasil' : k.soal} className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-5">
      {k.hasil && n && (
        <div className={`mb-5 flex items-center gap-4 rounded-2xl border-[3px] border-black p-4 ${n.warna}`} role="status">
          <Aset nama={n.aset} className="w-20 shrink-0" />
          <div>
            <p className="text-lg font-bold leading-tight">{n.judul}</p>
            <p className="font-display text-4xl leading-tight">{k.hasil.score}<span className="text-xl"> / 100</span></p>
          </div>
        </div>
      )}

      {!k.hasil && (
        <section aria-label="Soal">
          <h3 className="mb-2 font-bold">Soal, tingkat {k.tingkat}</h3>
          <div className="rounded-2xl border-2 border-black bg-white px-4 py-4"><JawabanTutor isi={k.soal} /></div>
        </section>
      )}

      {!k.hasil ? (
        <>
          {k.petunjuk && (k.lihatPetunjuk ? (
            <div className="mt-3 flex gap-3 rounded-xl bg-[#FFE9A8] px-4 py-3">
              <Lightbulb className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <div className="min-w-0"><JawabanTutor isi={k.petunjuk} /></div>
            </div>
          ) : (
            <button type="button" onClick={() => ubah({ ...k, lihatPetunjuk: true })} className="mt-3 inline-flex items-center gap-1.5 rounded-lg px-1 py-1 font-semibold underline underline-offset-4">
              <Lightbulb className="h-4 w-4" aria-hidden="true" /> Minta petunjuk
            </button>
          ))}
          <label htmlFor="jawaban-latihan" className="mt-5 block font-bold">Jawabanmu</label>
          <textarea
            id="jawaban-latihan"
            rows={7}
            maxLength={5000}
            value={k.jawaban}
            onChange={(e) => ubah({ ...k, jawaban: e.target.value })}
            placeholder="Tulis dengan kata-katamu sendiri"
            className={`mt-2 w-full resize-y rounded-xl border-2 border-black bg-white px-4 py-3 text-[1.05rem] leading-relaxed placeholder:text-black/55 focus:outline-none focus:ring-4 focus:ring-[#FFC52E] ${k.soal.includes('```') ? 'font-code !text-[0.95rem]' : ''}`}
          />
          {kotakGalat}
          <button type="button" onClick={nilai} disabled={!!sibuk} className="tombol mt-4 w-full bg-[#1FA971] text-lg !text-white disabled:opacity-70">{sibuk === 'nilai' ? 'Membaca jawabanmu' : 'Nilai jawabanku'}</button>
          <button type="button" onClick={buatSoal} disabled={!!sibuk} className="mt-3 w-full py-2 font-semibold underline underline-offset-4 disabled:opacity-60">{sibuk === 'soal' ? 'Menyusun soal' : 'Ganti soal'}</button>
        </>
      ) : (
        <div className="space-y-5">
          {k.hasil.feedback && <JawabanTutor isi={k.hasil.feedback} />}
          {([['Yang sudah tepat', k.hasil.benar, Check, 'bg-[#C9F2D6]'], ['Yang perlu diperbaiki', k.hasil.perbaiki, Wrench, 'bg-[#FFD9A8]']] as const).map(([judul, isi, Ikon, warna]) =>
            isi.length > 0 && (
              <section key={judul}>
                <h3 className="font-bold">{judul}</h3>
                <ul className="mt-2 space-y-2.5">
                  {isi.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-black ${warna}`}><Ikon className="h-4 w-4" aria-hidden="true" /></span>
                      <div className="min-w-0 flex-1"><JawabanTutor isi={b} /></div>
                    </li>
                  ))}
                </ul>
              </section>
            ),
          )}
          <div className="space-y-2">
            {k.hasil.correctAnswer && (
              <details className="rounded-xl border-2 border-black bg-white">
                <summary className="cursor-pointer px-4 py-3 font-bold">Lihat contoh jawaban</summary>
                <div className="border-t-2 border-black px-4 py-4"><JawabanTutor isi={k.hasil.correctAnswer} /></div>
              </details>
            )}
            <details className="rounded-xl border-2 border-black bg-white">
              <summary className="cursor-pointer px-4 py-3 font-bold">Lihat soal dan jawabanku</summary>
              <div className="space-y-4 border-t-2 border-black px-4 py-4">
                <JawabanTutor isi={k.soal} />
                <p className={`whitespace-pre-wrap break-words rounded-lg bg-[#FFF1D2] px-3 py-2 ${k.soal.includes('```') ? 'font-code text-[0.95rem]' : ''}`}>{k.jawaban}</p>
              </div>
            </details>
          </div>
          {kotakGalat}
          <div className="grid gap-2 sm:grid-cols-2">
            {k.hasil.score < 90 && <button type="button" onClick={() => ubah({ ...k, hasil: null })} className={tombolPutih}>Perbaiki jawabanku</button>}
            <button type="button" onClick={() => bahas({ dari: 'siswa', kutipan: k.soal, teks: `Jawabanku: ${k.jawaban}\n\nTolong bahas soal ini. Bagian mana yang bisa lebih baik?` })} className={tombolPutih}>Bahas di diskusi</button>
            <button type="button" onClick={() => ubah({ ...LATIHAN_BARU, tingkat: k.tingkat, riwayat: k.riwayat })} className="rounded-xl border-2 border-black bg-[#FFC52E] px-4 py-2.5 font-bold hover:bg-[#FFB800] sm:col-span-2">Soal lain</button>
          </div>
        </div>
      )}
    </div>
  );
}
