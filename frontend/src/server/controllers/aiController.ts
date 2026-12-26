import { Request, Response } from 'express';
import { chatWithAI, evaluateAnswer, generateQuestion, type PesanRiwayat, type Tingkat } from '../services/groqService';

const teks = (v: unknown, maks: number) => (typeof v === 'string' ? v.trim().slice(0, maks) : '');
const tolak = (res: Response, message: string) => res.status(400).json({ success: false, message });
const gagal = (res: Response, error: any) => res.status(503).json({ success: false, message: error.message });

export const generate = async (req: Request, res: Response) => {
  const materi = teks(req.body.materialContent, 60_000);
  if (!materi) return tolak(res, 'Materi ini belum punya isi, jadi soalnya belum bisa dibuat.');
  const tingkat: Tingkat = ['gampang', 'sedang', 'menantang'].includes(req.body.tingkat) ? req.body.tingkat : 'sedang';
  const sebelumnya = (Array.isArray(req.body.sebelumnya) ? req.body.sebelumnya : []).map((s: unknown) => teks(s, 400)).filter(Boolean).slice(-5);
  try {
    res.json({ success: true, data: await generateQuestion(materi, tingkat, sebelumnya) });
  } catch (error) {
    gagal(res, error);
  }
};

export const evaluate = async (req: Request, res: Response) => {
  const soal = teks(req.body.question, 3000);
  const jawaban = teks(req.body.answer, 5000);
  const materi = teks(req.body.materialContent, 60_000);
  if (!jawaban) return tolak(res, 'Tulis jawabanmu dulu.');
  if (!soal || !materi) return tolak(res, 'Soalnya tidak ditemukan. Buat soal baru dulu.');
  try {
    res.json({ success: true, data: await evaluateAnswer(soal, jawaban, materi) });
  } catch (error) {
    gagal(res, error);
  }
};

export const chat = async (req: Request, res: Response) => {
  const pesan = teks(req.body.message, 2000);
  if (!pesan) return tolak(res, 'Tulis pertanyaanmu dulu.');
  // Riwayat datang dari browser, jadi hanya peran user dan assistant yang diterima.
  const riwayat: PesanRiwayat[] = (Array.isArray(req.body.history) ? req.body.history : [])
    .filter((p: any) => p?.role === 'user' || p?.role === 'assistant')
    .map((p: any) => ({ role: p.role, content: teks(p.content, 2000) }))
    .filter((p: PesanRiwayat) => p.content)
    .slice(-6);
  try {
    res.json({ success: true, data: await chatWithAI(pesan, teks(req.body.materialContent, 60_000), riwayat, teks(req.body.kutipan, 1500)) });
  } catch (error) {
    gagal(res, error);
  }
};
