// Memasukkan materi dari folder materi/ ke database. Aman dijalankan berulang kali:
// materi dengan judul sama diperbarui, yang lain tidak disentuh, dan tidak ada yang dihapus.
//   DATABASE_URL=... node scripts/isi-materi.mjs          (tulis)
//   node scripts/isi-materi.mjs --cek                     (hanya periksa berkas)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const FOLDER = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'materi');
const hanyaCek = process.argv.includes('--cek');

export function bacaKursus(teks, nama) {
  const m = teks.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`${nama}: bagian --- di awal berkas tidak ada`);
  const meta = { bab_lama: [] };
  for (const b of m[1].split('\n')) {
    const i = b.indexOf(':');
    const [k, v] = [b.slice(0, i).trim(), b.slice(i + 1).trim()];
    if (k === 'bab_lama') meta.bab_lama.push(v.split('=>').map((x) => x.trim()));
    else meta[k] = v;
  }
  const bagian = [];
  let bab = '';
  let kode = false;
  for (const b of teks.slice(m[0].length).split('\n')) {
    if (b.startsWith('```')) kode = !kode;
    const t = !kode && b.match(/^(# BAB|## MATERI|## KUIS|## PROYEK) (.+)/);
    if (!t) {
      bagian.at(-1)?.baris.push(!kode && b.startsWith('### ') ? b.slice(1) : b);
    } else if (t[1] === '# BAB') bab = t[2].trim();
    else bagian.push({ jenis: t[1].slice(3), judul: t[2].trim(), bab, baris: [] });
  }
  if (kode) throw new Error(`${nama}: ada blok kode yang tidak ditutup`);
  for (const x of bagian) {
    let isi = x.baris.join('\n').trim();
    const d = isi.match(/^_(.+)_\n/);
    if (d) isi = isi.slice(d[0].length).trim();
    isi = x.jenis === 'KUIS' ? acakPilihan(isi) : isi.replace(/(```cek\n)([\s\S]*?)(```)/g, (_, a, b, c) => a + acakPilihan(b) + c);
    Object.assign(x, { ringkas: d?.[1] ?? null, isi });
    delete x.baris;
  }
  return { ...meta, bagian };
}

export function bacaKuis(isi) {
  const soal = [];
  for (const b of isi.split('\n').map((x) => x.trim())) {
    if (b.startsWith('?')) soal.push({ tanya: b.slice(1).trim(), pilihan: [], benar: -1 });
    else if (/^[+-] /.test(b)) {
      if (b[0] === '+') soal.at(-1).benar = soal.at(-1).pilihan.length;
      soal.at(-1).pilihan.push(b.slice(2).trim());
    }
  }
  return soal;
}

// Urutan pilihan diacak tetap (hasilnya selalu sama), supaya jawaban benar tidak menumpuk di posisi tertentu.
function acakPilihan(isi) {
  return isi.replace(/^(\?.*\n)((?:[+-] .*(?:\n|$))+)/gm, (_, tanya, pilihan) => {
    const daftar = pilihan.trimEnd().split('\n');
    const nilai = (x) => crypto.createHash('md5').update(tanya + x).digest('hex');
    return `${tanya}${daftar.sort((a, b) => (nilai(a) < nilai(b) ? -1 : 1)).join('\n')}\n`;
  });
}

function periksa(k, nama) {
  const salah = [];
  const judul = new Set();
  for (const x of k.bagian) {
    if (judul.has(x.judul)) salah.push(`judul ganda: ${x.judul}`);
    judul.add(x.judul);
    if (/[\u2013\u2014]/.test(x.isi + x.judul + (x.ringkas ?? ''))) salah.push(`tanda pisah panjang di: ${x.judul}`);
    const cek = x.jenis === 'KUIS' ? [x.isi] : [...x.isi.matchAll(/```cek\n([\s\S]*?)```/g)].map((m) => m[1]);
    if (x.jenis === 'MATERI' && !cek.length) salah.push(`tanpa cek paham: ${x.judul}`);
    for (const s of cek.flatMap(bacaKuis)) {
      if (s.benar < 0) salah.push(`soal tanpa jawaban di ${x.judul}: ${s.tanya}`);
      if (x.jenis === 'KUIS' && s.pilihan.length !== 4) salah.push(`kuis harus 4 pilihan di ${x.judul}: ${s.tanya}`);
    }
  }
  if (salah.length) throw new Error(`${nama}\n  ${salah.join('\n  ')}`);
}

const kursus = fs.readdirSync(FOLDER).filter((f) => /^\d.*\.md$/.test(f)).sort().map((f) => {
  const k = bacaKursus(fs.readFileSync(path.join(FOLDER, f), 'utf8'), f);
  periksa(k, f);
  return k;
});

const jumlah = (j) => kursus.reduce((n, k) => n + k.bagian.filter((x) => x.jenis === j).length, 0);
for (const k of kursus) console.log(`${k.judul}: ${k.bagian.filter((x) => x.jenis === 'MATERI').length} materi`);
console.log(`Total ${kursus.length} kursus, ${jumlah('MATERI')} materi, ${jumlah('KUIS')} kuis, ${jumlah('PROYEK')} proyek`);
if (hanyaCek) process.exit(0);

const { default: pg } = await import('pg');
const { default: bcrypt } = await import('bcryptjs');
const url = process.env.DATABASE_URL.split('?')[0];
const lokal = /@(localhost|127\.0\.0\.1|db)[:/]/.test(url);
const db = new pg.Client({ connectionString: url, ssl: lokal ? false : { rejectUnauthorized: true } });
await db.connect();
const satu = async (q, p) => (await db.query(q, p)).rows[0];

try {
  await db.query('BEGIN');
  await db.query('ALTER TABLE materials ADD COLUMN IF NOT EXISTS chapter VARCHAR(120)');

  // Penulis untuk kursus yang tidak punya mentor khusus. Passwordnya acak dan tidak disimpan di mana pun.
  const tim =
    (await satu('select id from users where email=$1', ['materi@codelabstudio.cloud'])) ??
    (await satu(
      `insert into users (name,email,password,role,bio,is_verified,created_at,updated_at)
       values ('Tim Codelab','materi@codelabstudio.cloud',$1,'mentor','Tim materi Codelab Indonesia',true,now(),now()) returning id`,
      [await bcrypt.hash(crypto.randomBytes(24).toString('hex'), 10)],
    ));

  for (const k of kursus) {
    const lama = await satu('select id from courses where lower(title)=lower($1) and not coalesce(is_deleted,false) order by id limit 1', [k.lanjutan_dari ?? k.judul]);
    const pemilik = k.mentor_dari
      ? await satu('select mentor_id as id from courses where lower(title)=lower($1) order by id limit 1', [k.mentor_dari])
      : null;
    let id = lama?.id;
    if (id) {
      await db.query('update courses set title=$2, description=$3, category=$4, updated_at=now() where id=$1', [id, k.judul, k.deskripsi, k.kategori]);
    } else {
      ({ id } = await satu(
        `insert into courses (mentor_id,title,description,category,difficulty,education_level,price,is_published,is_deleted,created_at,updated_at)
         values ($1,$2,$3,$4,$5,$6,0,true,false,now(),now()) returning id`,
        [pemilik?.id ?? tim.id, k.judul, k.deskripsi, k.kategori, k.tingkat ?? 'beginner', k.jenjang ?? 'SMA'],
      ));
    }

    // Materi yang sudah ada sebelumnya cukup dibagi per bab, isinya tidak diubah.
    const judulBaru = new Set(k.bagian.map((x) => x.judul));
    const { rows: adaan } = await db.query('select id,title from materials where course_id=$1 and not coalesce(is_deleted,false) order by order_index,id', [id]);
    let bab = k.bab_awal ?? null;
    let urut = 0;
    for (const x of adaan.filter((a) => !judulBaru.has(a.title))) {
      const cocok = k.bab_lama.find(([awal]) => x.title.toLowerCase().startsWith(awal.toLowerCase()));
      if (cocok) bab = cocok[1];
      await db.query('update materials set chapter=$2, order_index=$3 where id=$1', [x.id, bab, ++urut]);
    }

    let no = 1000;
    for (const x of k.bagian) {
      if (x.jenis === 'MATERI') {
        const isi = [++no, x.bab, x.ringkas, x.isi];
        const ada = await satu('select id from materials where course_id=$1 and title=$2 limit 1', [id, x.judul]);
        if (ada) await db.query('update materials set order_index=$2,chapter=$3,description=$4,content=$5,updated_at=now() where id=$1', [ada.id, ...isi]);
        else await db.query('insert into materials (course_id,title,order_index,chapter,description,content,is_locked,is_deleted,created_at,updated_at) values ($1,$2,$3,$4,$5,$6,false,false,now(),now())', [id, x.judul, ...isi]);
        continue;
      }
      if (await satu('select 1 from assignments where course_id=$1 and title=$2', [id, x.judul])) continue;
      const tugas = await satu(
        'insert into assignments (course_id,title,description,type,max_score,created_at,updated_at) values ($1,$2,$3,$4,100,now(),now()) returning id',
        [id, x.judul, x.jenis === 'KUIS' ? x.ringkas : x.isi, x.jenis === 'KUIS' ? 'kuis' : 'tugas'],
      );
      if (x.jenis === 'KUIS') {
        for (const [i, s] of bacaKuis(x.isi).entries()) {
          await db.query('insert into quiz_questions (assignment_id,question_text,option_a,option_b,option_c,option_d,correct_answer,order_index) values ($1,$2,$3,$4,$5,$6,$7,$8)', [tugas.id, s.tanya, ...s.pilihan, 'abcd'[s.benar], i]);
        }
      }
    }
  }
  await db.query('COMMIT');
  console.log('Semua materi sudah masuk ke database.');
} catch (e) {
  await db.query('ROLLBACK');
  console.error('Dibatalkan, database tidak berubah:', e.message);
  process.exitCode = 1;
} finally {
  await db.end();
}
