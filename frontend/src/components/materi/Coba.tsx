'use client';

import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { jalankanPython, jalankanSql, type HasilSql } from './ruangCoba';

export type BahasaCoba = 'html' | 'python' | 'sql';

const NAMA: Record<BahasaCoba, string> = { html: 'index.html', python: 'latihan.py', sql: 'latihan.sql' };

/** Editor kecil di dalam materi. HTML tampil langsung, Python dan SQL lewat tombol Jalankan. */
export default function Coba({ bahasa, awal }: { bahasa: BahasaCoba; awal: string }) {
  const [kode, setKode] = useState(awal);
  const [keluaran, setKeluaran] = useState<string | null>(null);
  const [tabel, setTabel] = useState<HasilSql[] | null>(null);
  const [sibuk, setSibuk] = useState(false);
  const barisKode = Math.min(Math.max(kode.split('\n').length, 4), 22);

  const jalankan = async () => {
    setSibuk(true);
    setTabel(null);
    setKeluaran(bahasa === 'python' ? 'Menyiapkan Python. Yang pertama agak lama, berikutnya langsung.' : null);
    try {
      if (bahasa === 'python') setKeluaran(await jalankanPython(kode));
      else {
        const hasil = await jalankanSql(kode);
        setTabel(hasil);
        setKeluaran(hasil.length ? null : 'Perintah berhasil, tapi tidak ada baris yang ditampilkan.');
      }
    } catch (e: any) {
      setKeluaran(`Error: ${e.message}`);
    } finally {
      setSibuk(false);
    }
  };

  const ulang = () => {
    setKode(awal);
    setKeluaran(null);
    setTabel(null);
  };

  return (
    <div className="kotak not-prose my-8 overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b-[3px] border-black bg-[#FFC52E] px-4 py-2.5">
        <span className="font-display text-xl uppercase leading-none tracking-wide">Coba sendiri</span>
        <span className="font-code text-sm">{NAMA[bahasa]}</span>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={ulang} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-bold hover:bg-black/10">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Ulangi
          </button>
          {bahasa !== 'html' && (
            <button
              type="button"
              onClick={jalankan}
              disabled={sibuk}
              className="flex items-center gap-1.5 rounded-lg border-2 border-black bg-[#1FA971] px-3 py-1.5 text-sm font-bold text-white disabled:opacity-60"
            >
              <Play className="h-4 w-4" aria-hidden="true" /> {sibuk ? 'Menjalankan' : 'Jalankan'}
            </button>
          )}
        </div>
      </div>
      <div className={bahasa === 'html' ? 'grid lg:grid-cols-2' : ''}>
        <textarea
          aria-label={`Kode ${bahasa.toUpperCase()} yang bisa kamu ubah`}
          value={kode}
          onChange={(e) => setKode(e.target.value)}
          onKeyDown={(e) => {
            // Tab menambah indentasi. Esc lalu Tab untuk keluar dari kotak ini.
            const t = e.currentTarget;
            if (e.key === 'Escape') t.dataset.keluar = '1';
            else if (e.key === 'Tab' && !e.shiftKey && !t.dataset.keluar) {
              e.preventDefault();
              t.setRangeText('  ', t.selectionStart, t.selectionEnd, 'end');
              setKode(t.value);
            } else delete t.dataset.keluar;
          }}
          rows={barisKode}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          wrap="off"
          className="block w-full resize-y border-0 bg-[#1B1B1B] p-4 font-code text-[15px] leading-7 text-[#FFE27A] caret-white focus:ring-inset"
        />
        {bahasa === 'html' && (
          <iframe
            title="Hasil kodemu"
            sandbox="allow-scripts allow-modals"
            srcDoc={`<style>body{font-family:system-ui,sans-serif}</style>${kode}`}
            className="h-full min-h-[14rem] w-full border-t-[3px] border-black bg-white lg:border-l-[3px] lg:border-t-0"
          />
        )}
      </div>
      <div aria-live="polite">
        {keluaran !== null && (
          <pre className="max-h-80 overflow-auto whitespace-pre-wrap border-t-[3px] border-black bg-white p-4 font-code text-[15px] leading-7">{keluaran}</pre>
        )}
        {tabel?.map((h, i) => (
          <div key={i} className="max-h-80 overflow-auto border-t-[3px] border-black bg-white">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-[#FFE9A8]">
                <tr>{h.kolom.map((k, j) => <th key={j} className="px-4 py-2 font-bold">{k}</th>)}</tr>
              </thead>
              <tbody>
                {h.baris.map((b, j) => (
                  <tr key={j} className="border-t border-black/15">
                    {b.map((s, l) => <td key={l} className="px-4 py-2">{s === null ? 'NULL' : String(s)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
