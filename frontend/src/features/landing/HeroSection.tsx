import Link from 'next/link';
import { contactInfo } from '@/shared/data/landingData';
import Aset from '@/components/aset/Aset';
import Gunung from '@/components/aset/Gunung';
import LabPlayground from './LabPlayground';

export default function HeroSection() {
  return (
    <section className="latar-kuning relative overflow-hidden">
      <Aset nama="sirkuit" segera className="absolute left-1/2 top-20 w-[46rem] max-w-none -translate-x-1/2 opacity-80 md:w-[70rem]" />
      <Aset nama="bunga" className="absolute -left-20 top-28 w-56 opacity-70" />
      <Aset nama="bunga" className="absolute -right-16 bottom-32 w-64 opacity-70" />
      <Aset nama="kilau" className="absolute left-[46%] top-40 hidden w-16 lg:block" />
      <Aset nama="kilau" className="absolute bottom-52 left-[6%] w-12" />

      <div className="container-app relative z-10 grid items-center gap-14 pb-40 pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-56 lg:pt-40">
        <div className="relative">
          <p className="stiker mb-5 -rotate-2 bg-white text-lg sm:text-xl">Your playground for coding</p>
          <h1 className="judul text-[clamp(2.9rem,6vw,5.7rem)]">
            Belajar coding <span className="judul-kuning lg:block">sambil bikin sesuatu</span>
          </h1>
          <p className="mt-6 max-w-[33rem] text-lg font-medium leading-relaxed md:text-xl">
            Latihan dengan tutor AI yang langsung menilai jawabanmu, dan mentor yang bisa ditanya kalau kamu mentok.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/register" className="tombol bg-[#1FA971] px-8 py-4 text-lg text-white">
              Daftar gratis
            </Link>
            <a href={contactInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="tombol bg-white px-8 py-4 text-lg">
              Tanya lewat WhatsApp
            </a>
          </div>
        </div>

        <div className="relative">
          <Aset nama="python" className="apung-lambat absolute -left-10 -top-14 z-20 hidden w-20 sm:block lg:w-24" />
          <LabPlayground />
        </div>
      </div>
      <Gunung />
    </section>
  );
}
