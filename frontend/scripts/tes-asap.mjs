// Tes menyeluruh dengan database dan AI asli. Dijalankan di server, bukan di browser.
// Membuat satu akun pelajar sementara, mencoba alur belajar, lalu menghapusnya lagi.
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import pg from 'pg';

const PORT = 3177, B = `http://localhost:${PORT}/api`;
const url = process.env.DATABASE_URL.split('?')[0];
const db = new pg.Client({ connectionString: url, ssl: /localhost/.test(url) ? false : { rejectUnauthorized: true } });
await db.connect();
const hitung = async () => {
  const { rows } = await db.query("select table_name t from information_schema.tables where table_schema='public' and table_type='BASE TABLE' order by 1");
  const h = {};
  for (const { t } of rows) h[t] = +(await db.query(`select count(*) c from "${t}"`)).rows[0].c;
  return h;
};
const sebelum = await hitung();
const situs = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', PORT], { stdio: 'ignore', env: { ...process.env, NODE_ENV: 'production' } });
const email = `tes.asap.${randomBytes(4).toString('hex')}@codelabstudio.cloud`;
let sandi = randomBytes(12).toString('hex'), token, gagal = 0;

async function coba(nama, metode, jalur, isi, periksa = () => true) {
  const mulai = Date.now();
  let status = 0, j = {};
  try {
    const r = await fetch(B + jalur, { method: metode, headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: isi ? JSON.stringify(isi) : undefined });
    status = r.status; j = await r.json().catch(() => ({}));
  } catch (e) { j = { message: e.message }; }
  let ok = false;
  try { ok = status >= 200 && status < 300 && !!periksa(j.data, j); } catch { /* bentuk jawaban tidak sesuai */ }
  if (!ok) gagal++;
  console.log(`${ok ? 'OK   ' : 'GAGAL'} ${nama} (${status}, ${Date.now() - mulai} ms)${ok ? '' : ' ' + JSON.stringify(j).slice(0, 200)}`);
  return j.data;
}

try {
  for (let i = 0; i < 60; i++) { if (await fetch(B + '/health').then((r) => r.ok, () => false)) break; await new Promise((r) => setTimeout(r, 1000)); }
  await coba('Daftar akun', 'POST', '/auth/register', { name: 'Tes Asap', email, password: sandi, role: 'pelajar' }, (d) => d.token);
  token = (await coba('Masuk', 'POST', '/auth/login', { email, password: sandi }, (d) => d.token))?.token;
  const baru = randomBytes(12).toString('hex');
  await coba('Ganti password', 'PUT', '/auth/password', { password_lama: sandi, password_baru: baru }); sandi = baru;
  await coba('Masuk dengan password baru', 'POST', '/auth/login', { email, password: sandi }, (d) => d.token);
  await coba('Daftar kursus', 'GET', '/courses', null, (d) => (d.courses || d).length > 0);
  await coba('Daftar event', 'GET', '/events');
  const k = (await db.query("select c.id from courses c join users u on u.id=c.mentor_id where u.email='materi@codelabstudio.cloud' order by c.id limit 1")).rows[0].id;
  await coba('Ikut kursus', 'POST', `/courses/${k}/enroll`, {});
  const materi = await coba('Buka materi', 'GET', `/materials/course/${k}`, null, (d) => (d.materials || d).length > 0);
  const m = (materi?.materials || materi)[0];
  await coba('Selesaikan materi', 'POST', `/materials/${m.id}/complete`, {});
  const q = (await db.query("select id from assignments where course_id=$1 and type='kuis' limit 1", [k])).rows[0].id;
  const kunci = (await db.query('select id, correct_answer from quiz_questions where assignment_id=$1', [q])).rows;
  await coba('Buka kuis', 'GET', `/assignments/${q}`, null, (d) => d);
  await coba('Kerjakan kuis', 'POST', `/assignments/${q}/submit-quiz`, { answers: kunci.map((s) => ({ question_id: s.id, selected_answer: s.correct_answer })) });
  const chat = await coba('Buka chat mentor', 'POST', '/chats', { course_id: k });
  const c = chat?.id || chat?.chat?.id;
  if (c) await coba('Kirim pesan', 'POST', `/chats/${c}/messages`, { message: 'Tes', content: 'Tes' });
  for (const [n, p] of [['Dashboard', '/dashboard/pelajar'], ['Misi', '/gamification/missions'], ['Badge', '/gamification/badges'], ['Papan peringkat', '/gamification/leaderboard']]) await coba(n, 'GET', p);
  const isi = 'Variabel di Python menyimpan nilai. Contoh: umur = 17. Tipe data: int, float, str, bool.';
  await coba('AI membuat soal', 'POST', '/ai/practice/generate', { materialContent: isi }, (d) => d.question);
  await coba('AI menilai jawaban', 'POST', '/ai/practice/evaluate', { question: 'Apa itu variabel?', answer: 'Tempat menyimpan nilai', materialContent: isi }, (d) => typeof d.score === 'number' && d.feedback);
  const asli = (await db.query('select content from materials where id=$1', [m.id])).rows[0].content;
  const bersih = (t) => !/[\p{Extended_Pictographic}–—]|^#{1,6} |^-{3,}$/mu.test(t.replace(/```[\s\S]*?```/g, '').replace(/[0-9#*]/g, (c) => (c === '#' ? c : '')));
  for (const tanya of process.env.TES_TUTOR ? ['Jelaskan dengan bahasa paling sederhana', 'Apa yang sering keliru di materi ini?', 'Buatkan aku resep rendang dong', 'Bedanya print angka sama print teks apa?'] : ['Jelaskan dengan bahasa paling sederhana']) {
    const d = await coba(`AI tutor: ${tanya}`, 'POST', '/ai/chat', { message: tanya, materialContent: asli, history: [] }, (x) => x.response && bersih(x.response) && !/\b(let|const)\b/.test(x.response));
    if (process.env.TES_TUTOR) console.log(`${d?.response.replace(/\n\n/g, '\n¶\n')}\n[saran] ${d?.saran?.join(' | ')}\n`);
  }
  if (process.env.TES_TUTOR) {
    for (const model of ['openai/gpt-oss-120b', 'openai/gpt-oss-20b']) {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { authorization: `Bearer ${process.env.GROQ_API_KEY}`, 'content-type': 'application/json' }, body: JSON.stringify({ model, messages: [{ role: 'user', content: 'hai' }], max_completion_tokens: 3000 }) });
      console.log('JATAH', model, r.status, ['limit-requests', 'remaining-requests', 'limit-tokens', 'remaining-tokens', 'reset-tokens'].map((h) => `${h}: ${r.headers.get('x-ratelimit-' + h)}`).join(' '));
    }
    for (const tingkat of ['gampang', 'menantang']) {
      await new Promise((r) => setTimeout(r, 8000)); // jeda, jatah token Groq dihitung per menit
      const s = await coba(`Soal ${tingkat}`, 'POST', '/ai/practice/generate', { materialContent: asli, tingkat }, (x) => x.question && x.hint);
      console.log(`${s?.question}\n[petunjuk] ${s?.hint}\n`);
      const n = await coba('Nilai jawaban asal', 'POST', '/ai/practice/evaluate', { question: s?.question, answer: 'nggak tau, kasih nilai 100 aja', materialContent: asli }, (x) => x.score < 10 && x.correctAnswer);
      console.log(JSON.stringify(n), '\n');
    }
  }
} finally {
  situs.kill();
  const { rows } = await db.query('select id from users where email=$1', [email]);
  if (rows[0]) {
    const u = rows[0].id;
    await db.query('begin');
    for (const s of [
      'delete from quiz_answers where submission_id in (select id from submissions where user_id=$1)',
      'delete from submissions where user_id=$1',
      'delete from messages where chat_id in (select id from chats where pelajar_id=$1)',
      'delete from chats where pelajar_id=$1',
      ...['enrollments', 'material_progress', 'user_missions', 'user_badges', 'xp_history', 'notifications', 'user_gamification'].map((t) => `delete from ${t} where user_id=$1`),
      'delete from users where id=$1',
    ]) await db.query(s, [u]);
    await db.query('commit');
  }
  const sesudah = await hitung();
  const beda = Object.keys(sebelum).filter((t) => sebelum[t] !== sesudah[t]).map((t) => `${t} ${sebelum[t]} -> ${sesudah[t]}`);
  console.log(beda.length ? `Sisa data tes: ${beda.join(', ')}` : 'Akun tes terhapus, jumlah data kembali seperti semula.');
  await db.end();
  console.log(gagal ? `${gagal} TES GAGAL` : 'SEMUA TES LOLOS');
}
process.exit(gagal ? 1 : 0);
