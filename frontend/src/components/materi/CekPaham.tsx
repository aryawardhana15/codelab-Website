'use client';

import { useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import Aset from '@/components/aset/Aset';
import { bacaSoal } from './bacaSoal';

/** Kuis cepat di akhir materi. Hanya untuk latihan, tidak dinilai. */
export default function CekPaham({ sumber }: { sumber: string }) {
  const soal = useMemo(() => bacaSoal(sumber), [sumber]);
  const [jawaban, setJawaban] = useState<Record<number, number>>({});
  const terjawab = Object.keys(jawaban).length;
  const benar = soal.filter((s, i) => s.pilihan[jawaban[i]]?.benar).length;
  const selesai = soal.length > 0 && terjawab === soal.length;

  return (
    <section className="kotak not-prose my-10 bg-[#BFE3FF] p-5 sm:p-7" aria-label="Cek paham">
      <div className="flex items-center gap-4">
        <Aset nama={selesai && benar === soal.length ? 'robot-piala' : 'robot-senang'} className="w-20 sm:w-24" />
        <div>
          <h2 className="font-display text-3xl uppercase leading-tight tracking-wide">Cek paham</h2>
          <p aria-live="polite">
            {selesai ? `Kamu benar ${benar} dari ${soal.length}.` : 'Pilih jawabanmu, penjelasannya langsung muncul.'}
          </p>
        </div>
      </div>
      <ol className="mt-5 space-y-5">
        {soal.map((s, i) => {
          const dipilih = jawaban[i];
          const sudah = dipilih !== undefined;
          return (
            <li key={i} className="rounded-xl border-2 border-black bg-white p-4 sm:p-5">
              <p className="font-bold">{i + 1}. {s.tanya}</p>
              <div className="mt-3 grid gap-2">
                {s.pilihan.map((p, j) => {
                  const warna = !sudah
                    ? 'bg-white hover:bg-[#FFF1D2]'
                    : p.benar
                      ? 'bg-[#C9F2D6]'
                      : j === dipilih
                        ? 'bg-[#FFD3D3]'
                        : 'bg-white opacity-60';
                  return (
                    <button
                      key={j}
                      type="button"
                      disabled={sudah}
                      onClick={() => setJawaban((a) => ({ ...a, [i]: j }))}
                      className={`flex items-center justify-between gap-3 rounded-lg border-2 border-black px-4 py-2.5 text-left ${warna}`}
                    >
                      <span>{p.teks}</span>
                      {sudah && p.benar && <Check className="h-5 w-5 shrink-0" aria-label="Jawaban benar" />}
                      {sudah && !p.benar && j === dipilih && <X className="h-5 w-5 shrink-0" aria-label="Pilihanmu, belum tepat" />}
                    </button>
                  );
                })}
              </div>
              {sudah && s.alasan && <p className="mt-3 leading-relaxed">{s.alasan}</p>}
            </li>
          );
        })}
      </ol>
      {selesai && benar < soal.length && (
        <button type="button" onClick={() => setJawaban({})} className="tombol mt-5 bg-[#FFC52E] px-5 py-2">Coba lagi</button>
      )}
    </section>
  );
}
