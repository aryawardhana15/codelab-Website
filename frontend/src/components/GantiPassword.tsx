'use client';

import type React from 'react';
import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import api from '@/lib/api';

const KOSONG = { lama: '', baru: '', ulang: '' };

export default function GantiPassword() {
  const [isi, setIsi] = useState(KOSONG);
  const [pesan, setPesan] = useState<{ berhasil: boolean; teks: string } | null>(null);
  const [proses, setProses] = useState(false);

  const kirim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isi.baru !== isi.ulang) {
      setPesan({ berhasil: false, teks: 'Password baru yang diketik ulang belum sama.' });
      return;
    }
    setProses(true);
    setPesan(null);
    try {
      await api.put('/auth/password', { password_lama: isi.lama, password_baru: isi.baru });
      setIsi(KOSONG);
      setPesan({ berhasil: true, teks: 'Password berhasil diganti. Pakai password baru saat masuk berikutnya.' });
    } catch (error: any) {
      setPesan({ berhasil: false, teks: error.response?.data?.message || 'Password belum terganti. Coba lagi.' });
    } finally {
      setProses(false);
    }
  };

  const kolom = (nama: keyof typeof KOSONG, label: string, otomatis: string) => (
    <div>
      <label htmlFor={`password-${nama}`} className="input-label">{label}</label>
      <input
        type="password"
        id={`password-${nama}`}
        value={isi[nama]}
        onChange={(e) => setIsi({ ...isi, [nama]: e.target.value })}
        minLength={nama === 'lama' ? undefined : 8}
        autoComplete={otomatis}
        required
        className="input"
      />
    </div>
  );

  return (
    <div className="card mt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
        <KeyRound className="h-5 w-5 text-primary" />
        Ganti password
      </h2>
      <p className="text-gray-600 mb-6">Password baru minimal 8 karakter.</p>
      {pesan && (
        <p
          role="status"
          className={`mb-6 p-4 rounded-xl border-2 text-sm font-medium ${
            pesan.berhasil
              ? 'bg-success/10 border-success/30 text-success'
              : 'bg-error/10 border-error/30 text-error'
          }`}
        >
          {pesan.teks}
        </p>
      )}
      <form onSubmit={kirim} className="space-y-6">
        {kolom('lama', 'Password lama', 'current-password')}
        <div className="grid sm:grid-cols-2 gap-6">
          {kolom('baru', 'Password baru', 'new-password')}
          {kolom('ulang', 'Ketik ulang password baru', 'new-password')}
        </div>
        <button type="submit" disabled={proses} className="btn btn-primary disabled:opacity-50">
          {proses ? 'Mengganti...' : 'Ganti password'}
        </button>
      </form>
    </div>
  );
}
