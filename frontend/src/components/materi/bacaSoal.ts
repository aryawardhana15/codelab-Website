export interface Soal {
  tanya: string;
  pilihan: { teks: string; benar: boolean }[];
  alasan: string;
}

/**
 * Format soal di dalam materi:
 *   ? pertanyaan
 *   - pilihan salah
 *   + pilihan benar
 *   = penjelasan
 */
export function bacaSoal(sumber: string): Soal[] {
  const soal: Soal[] = [];
  for (const mentah of sumber.split('\n')) {
    const baris = mentah.trim();
    const isi = baris.slice(1).trim();
    const terakhir = soal[soal.length - 1];
    if (baris.startsWith('?')) soal.push({ tanya: isi, pilihan: [], alasan: '' });
    else if (!terakhir) continue;
    else if (baris.startsWith('+') || baris.startsWith('-')) terakhir.pilihan.push({ teks: isi, benar: baris[0] === '+' });
    else if (baris.startsWith('=')) terakhir.alasan = isi;
  }
  return soal;
}
