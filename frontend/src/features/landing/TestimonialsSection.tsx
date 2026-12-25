import Image from 'next/image';
import Aset from '@/components/aset/Aset';
import Gunung from '@/components/aset/Gunung';
import { testimonials } from '@/shared/data/landingData';

const foto = [
  { src: '/gallery/kelas-1.jpg', label: 'Latihan di kelas', alt: 'Peserta Codelab mengerjakan latihan dengan laptop di kelas', gaya: '-rotate-3' },
  { src: '/gallery/kelas-2.jpg', label: 'Penjelasan mentor', alt: 'Mentor Codelab menjelaskan materi di depan kelas', gaya: 'rotate-2 lg:mt-10' },
  { src: '/gallery/kelas-3.jpg', label: 'Belajar berdua', alt: 'Dua peserta Codelab belajar bersama', gaya: '-rotate-1' },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#1C1405] pb-52 pt-20 text-black lg:pb-64 lg:pt-28">
      <Aset nama="kilau" className="absolute left-[5%] top-20 w-16" />
      <Aset nama="kilau" className="absolute right-[6%] top-1/2 w-20" />
      <div className="container-app relative z-10">
        <h2 className="judul text-center text-5xl md:text-6xl xl:text-7xl">
          Cerita <span className="judul-kuning">dari peserta</span>
        </h2>

        <ul className="mt-14 grid gap-8 sm:grid-cols-3">
          {foto.map((f) => (
            <li key={f.src} className={`relative ${f.gaya}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border-[8px] border-white bg-white">
                <Image src={f.src} alt={f.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </div>
              <p className="stiker absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#FFC52E] text-lg">{f.label}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.7fr]">
          <div className="kotak relative flex flex-col justify-center bg-[#F9A21B] p-8">
            <p className="judul text-7xl xl:text-8xl">98,6%</p>
            <p className="mt-3 text-2xl font-bold leading-snug">peserta IT Career Compass memberi nilai 4 atau 5 dari 5</p>
            <p className="mt-3 font-medium">Dari 218 peserta yang mengisi survei, Agustus 2026.</p>
            <Aset nama="robot-piala" className="apung mx-auto mt-6 w-60" />
          </div>
          <ul className="grid gap-8 sm:grid-cols-2">
            {testimonials.map((t) => (
              <li key={t.name} className="kotak p-6">
                <figure className="flex h-full flex-col">
                  <blockquote className="flex-1 leading-relaxed">{t.text}</blockquote>
                  <figcaption className="mt-5 border-t-[3px] border-black pt-4">
                    <span className="block text-lg font-bold">{t.name}</span>
                    {t.company}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Gunung />
    </section>
  );
}
