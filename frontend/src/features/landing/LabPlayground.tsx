'use client';

import { useState } from 'react';
import Link from 'next/link';
import Labu from '@/components/labu/Labu';
import Aset from '@/components/aset/Aset';
import Jendela from '@/components/aset/Jendela';

const WARNA: Record<string, string> = {
  kuning: '#FBBA45',
  biru: '#2F7DE1',
  merah: '#E5484D',
  hijau: '#2FA66A',
  ungu: '#8457D8',
  oranye: '#F07A2B',
};

const KODE_AWAL = 'warna = "kuning"\nisi = 40\ngelembung = 5';

interface Hasil {
  warna: string;
  isi: number;
  gelembung: number;
}

/** Membaca kode latihan. Mengembalikan pesan yang bisa langsung dipakai untuk memperbaiki kode. */
function jalankan(kode: string, sebelumnya: Hasil): { hasil: Hasil; pesan: string | null } {
  const hasil = { ...sebelumnya };
  const baris = kode.split('\n');

  for (let i = 0; i < baris.length; i++) {
    const teks = baris[i].trim();
    if (!teks || teks.startsWith('#')) continue;
    const salah = (pesan: string) => ({ hasil: sebelumnya, pesan: `Baris ${i + 1}: ${pesan}` });

    const cocok = teks.match(/^([a-z]+)\s*=\s*(.*)$/i);
    if (!cocok) return salah('tulis dengan pola nama = nilai.');
    const [, nama, nilai] = cocok;

    if (nama === 'warna') {
      const isiTeks = nilai.match(/^(["'])(.*)\1$/);
      if (!isiTeks) return salah('warna adalah teks, jadi harus diapit tanda kutip.');
      if (!WARNA[isiTeks[2].toLowerCase()]) {
        return salah(`warna yang tersedia: ${Object.keys(WARNA).join(', ')}.`);
      }
      hasil.warna = isiTeks[2].toLowerCase();
    } else if (nama === 'isi' || nama === 'gelembung') {
      const batas = nama === 'isi' ? 100 : 12;
      if (!/^\d+$/.test(nilai) || Number(nilai) > batas) {
        return salah(`${nama} harus angka dari 0 sampai ${batas}.`);
      }
      hasil[nama] = Number(nilai);
    } else {
      return salah(`belum ada variabel bernama ${nama}.`);
    }
  }
  return { hasil, pesan: null };
}

export default function LabPlayground() {
  const [kode, setKode] = useState(KODE_AWAL);
  const [hasil, setHasil] = useState<Hasil>({ warna: 'kuning', isi: 40, gelembung: 5 });
  const [pesan, setPesan] = useState<string | null>(null);

  const ubah = (baru: string) => {
    setKode(baru);
    const jalan = jalankan(baru, hasil);
    setHasil(jalan.hasil);
    setPesan(jalan.pesan);
  };

  const selesai = !pesan && hasil.warna === 'biru' && hasil.isi === 90;

  return (
    <div className="relative">
      <div className="absolute -top-[8.6rem] right-2 z-0 w-44 sm:-top-[11.4rem] sm:w-60">
        {selesai ? (
          <Aset key="piala" nama="robot-piala" className="muncul w-full" />
        ) : (
          <Aset key="senang" nama="robot-senang" segera className="apung w-full" />
        )}
      </div>
      {selesai && (
        <p className="stiker muncul absolute -top-7 left-3 z-20 bg-[#E5383B] text-white" aria-hidden="true">
          +10 XP
        </p>
      )}

      <Jendela judul="labu.py" className="relative z-10 mt-32 sm:mt-40 lg:mt-24">
        <div className="grid sm:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col p-5">
            <label htmlFor="kode-labu" className="text-[17px] font-bold leading-snug">
              Misi: ubah warna jadi &quot;biru&quot;, lalu isi labunya sampai 90.
            </label>
            <textarea
              id="kode-labu"
              value={kode}
              onChange={(e) => ubah(e.target.value)}
              rows={4}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              aria-describedby="hasil-labu"
              className="mt-4 w-full flex-1 resize-none rounded-xl border-[3px] border-black bg-[#1B1B1B] p-4 font-code text-base leading-8 text-[#FFE27A] caret-white"
            />
            <p id="hasil-labu" role="status" className="mt-4 min-h-[3.2rem] text-[15px] font-medium leading-snug">
              {selesai ? (
                <>
                  <strong>Berhasil!</strong> Kamu baru saja mengubah dua variabel.{' '}
                  <Link href="/register" className="font-bold underline underline-offset-4">
                    Lanjut ke materi pertama
                  </Link>
                </>
              ) : (
                pesan || 'Labunya berubah begitu kamu mengetik.'
              )}
            </p>
          </div>
          <div className="latar-kotak flex items-end justify-center border-t-[3px] border-black px-4 py-6 sm:border-l-[3px] sm:border-t-0">
            <Labu warna={WARNA[hasil.warna]} isi={hasil.isi} gelembung={hasil.gelembung} className="h-52 w-auto sm:h-64" />
          </div>
        </div>
      </Jendela>
    </div>
  );
}
