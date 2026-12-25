// Menjalankan Python dan SQL langsung di browser siswa, tanpa server.

const PYODIDE = process.env.NEXT_PUBLIC_PYODIDE_URL || 'https://cdn.jsdelivr.net/npm/pyodide@314.0.8/';
const BATAS_KELUARAN = 6000;

function muatSkrip(src: string) {
  return new Promise<void>((ok, gagal) => {
    if (document.querySelector(`script[src="${src}"]`)) return ok();
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => ok();
    s.onerror = () => {
      s.remove();
      gagal(new Error('Gagal memuat. Periksa koneksi internetmu, lalu coba lagi.'));
    };
    document.head.appendChild(s);
  });
}

let python: Promise<any> | null = null;
function siapkanPython() {
  if (!python) {
    python = muatSkrip(`${PYODIDE}pyodide.js`)
      .then(() => (window as any).loadPyodide({ indexURL: PYODIDE }))
      .catch((e) => {
        python = null;
        throw e;
      });
  }
  return python;
}

export async function jalankanPython(kode: string): Promise<string> {
  const py = await siapkanPython();
  const baris: string[] = [];
  const tulis = { batched: (t: string) => baris.push(t) };
  py.setStdout(tulis);
  py.setStderr(tulis);
  py.setStdin({ stdin: () => window.prompt('Program meminta masukan:') ?? '' });
  const ruang = py.globals.get('dict')();
  try {
    await py.runPythonAsync(kode, { globals: ruang });
  } catch (e: any) {
    // Cukup baris terakhir, supaya pesan errornya terbaca oleh pemula.
    const pesan = String(e.message || e).trim().split('\n');
    const nomor = [...pesan].reverse().find((b) => b.includes('File "<exec>"'))?.match(/line (\d+)/)?.[1];
    baris.push(`${nomor ? `Baris ${nomor}: ` : ''}${pesan[pesan.length - 1]}`);
  } finally {
    ruang.destroy();
  }
  return baris.join('\n').slice(0, BATAS_KELUARAN) || '(tidak ada keluaran, coba tambahkan print)';
}

// Data latihan yang dipakai semua contoh SQL di materi.
const DATA_TOKO = `
CREATE TABLE pelanggan (id INTEGER PRIMARY KEY, nama TEXT, kota TEXT);
INSERT INTO pelanggan VALUES (1,'Rani','Malang'),(2,'Budi','Bogor'),(3,'Sinta','Malang'),(4,'Dimas','Surabaya'),(5,'Lala','Bogor');
CREATE TABLE produk (id INTEGER PRIMARY KEY, nama TEXT, kategori TEXT, harga INTEGER);
INSERT INTO produk VALUES (1,'Kopi Susu','Minuman',18000),(2,'Teh Lemon','Minuman',12000),(3,'Roti Bakar','Makanan',20000),(4,'Kentang','Makanan',15000),(5,'Stiker','Merch',5000);
CREATE TABLE pesanan (id INTEGER PRIMARY KEY, pelanggan_id INTEGER, produk_id INTEGER, jumlah INTEGER, tanggal TEXT);
INSERT INTO pesanan VALUES (1,1,1,2,'2026-11-02'),(2,2,3,1,'2026-11-03'),(3,1,4,1,'2026-11-10'),(4,3,1,3,'2026-11-15'),(5,5,2,2,'2026-12-01'),(6,3,3,2,'2026-12-04'),(7,2,1,1,'2026-12-04'),(8,1,2,4,'2026-12-10');
`;

export interface HasilSql {
  kolom: string[];
  baris: (string | number | null)[][];
}

export async function jalankanSql(kode: string): Promise<HasilSql[]> {
  await muatSkrip('/sql/sql-wasm.js');
  const SQL = await (window as any).initSqlJs({ locateFile: (f: string) => `/sql/${f}` });
  const db = new SQL.Database();
  try {
    db.run(DATA_TOKO);
    return db.exec(kode).map((h: any) => ({ kolom: h.columns, baris: h.values.slice(0, 100) }));
  } finally {
    db.close();
  }
}
