'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { contactInfo } from '@/shared/data/landingData';
import api from '@/lib/api';
import Aset from '@/components/aset/Aset';
import Jendela from '@/components/aset/Jendela';

interface ContactFormInput {
  full_name: string;
  email: string;
  subject: string;
  message: string;
}

const kontak = [
  { nama: 'WhatsApp', isi: contactInfo.whatsapp, href: contactInfo.whatsappLink },
  { nama: 'Email', isi: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { nama: 'Instagram', isi: contactInfo.instagram, href: contactInfo.instagramLink },
];

export default function ContactSection() {
  const [status, setStatus] = useState<{ berhasil: boolean; pesan: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput>();

  const kirim = async (data: ContactFormInput) => {
    setStatus(null);
    try {
      await api.post('/contacts', data);
      setStatus({ berhasil: true, pesan: 'Pesan terkirim. Kami balas lewat email yang kamu isi.' });
      reset();
    } catch (error: any) {
      setStatus({
        berhasil: false,
        pesan: error.response?.data?.message || 'Pesan belum terkirim. Coba lagi, atau hubungi kami lewat WhatsApp.',
      });
    }
  };

  const kolom = (nama: keyof ContactFormInput) => ({
    id: `kontak-${nama}`,
    'aria-invalid': !!errors[nama],
    'aria-describedby': errors[nama] ? `kontak-${nama}-salah` : undefined,
    className: `input ${errors[nama] ? 'input-error' : 'border-2 border-black'}`,
  });
  const salah = (nama: keyof ContactFormInput) =>
    errors[nama] && (
      <p id={`kontak-${nama}-salah`} className="mt-1 text-sm text-red-700">
        {errors[nama]?.message}
      </p>
    );

  return (
    <section id="contact" className="latar-kuning relative overflow-hidden border-y-[3px] border-black py-20 lg:py-28">
      <Aset nama="kilau" className="absolute left-[45%] top-24 hidden w-20 lg:block" />
      <div className="container-app relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="judul text-5xl md:text-6xl xl:text-7xl">
            Bingung mulai <span className="judul-kuning">dari mana?</span>
          </h2>
          <p className="mt-5 max-w-md text-lg font-medium leading-relaxed">
            Ceritakan tujuan belajarmu. Kami bantu pilihkan program yang paling cocok, tanpa biaya.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-6">
          <dl className="kotak space-y-3 p-6">
            {kontak.map((k) => (
              <div key={k.nama}>
                <dt className="text-gray-700">{k.nama}</dt>
                <dd>
                  <a
                    href={k.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold underline-offset-4 hover:underline"
                  >
                    {k.isi}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <Aset nama="robot-senang" className="apung w-52" />
          </div>
        </div>

        <Jendela judul="Kirim pesan" className="self-start">
        <form onSubmit={handleSubmit(kirim)} noValidate className="space-y-5 p-5 sm:p-7">
          <div>
            <label htmlFor="kontak-full_name" className="input-label">Nama lengkap</label>
            <input type="text" autoComplete="name" {...kolom('full_name')} {...register('full_name', { required: 'Isi namamu dulu.' })} />
            {salah('full_name')}
          </div>
          <div>
            <label htmlFor="kontak-email" className="input-label">Email</label>
            <input
              type="email"
              autoComplete="email"
              {...kolom('email')}
              {...register('email', {
                required: 'Isi email supaya kami bisa membalas.',
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Format email belum benar, contohnya nama@email.com.' },
              })}
            />
            {salah('email')}
          </div>
          <div>
            <label htmlFor="kontak-subject" className="input-label">Topik</label>
            <select {...kolom('subject')} className={`select ${errors.subject ? 'border-error' : 'border-2 border-black'}`} {...register('subject', { required: 'Pilih salah satu topik.' })}>
              <option value="">Pilih topik</option>
              <option value="learning">Konsultasi belajar</option>
              <option value="event">Event dan lomba</option>
              <option value="other">Program sekolah, kampus, atau lainnya</option>
            </select>
            {salah('subject')}
          </div>
          <div>
            <label htmlFor="kontak-message" className="input-label">Pesan</label>
            <textarea rows={5} {...kolom('message')} {...register('message', { required: 'Tulis pesanmu dulu.' })} />
            {salah('message')}
          </div>
          <button type="submit" disabled={isSubmitting} className="tombol bg-[#1FA971] px-8 py-4 text-lg text-white disabled:opacity-60">
            {isSubmitting ? 'Mengirim pesan' : 'Kirim pesan'}
          </button>
          <p role="status" className={status?.berhasil === false ? 'text-red-700' : 'text-gray-900'}>
            {status?.pesan}
          </p>
        </form>
        </Jendela>
      </div>
    </section>
  );
}
