import Aset, { type NamaAset } from '@/components/aset/Aset';
import { programs } from '@/shared/data/landingData';

const gaya: { aset: NamaAset; lebar: string; stiker: string; warna: string }[] = [
  { aset: 'robot-lambai', lebar: 'w-52', stiker: 'Mulai dari nol', warna: 'bg-[#E5383B] text-white' },
  { aset: 'robot-piala', lebar: 'w-60', stiker: 'Skala nasional', warna: 'bg-white' },
  { aset: 'folder', lebar: 'w-52', stiker: 'Kerja sama', warna: 'bg-[#1FA971] text-white' },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="latar-kuning relative overflow-hidden border-y-[3px] border-black py-20 lg:py-28">
      <Aset nama="bunga" className="absolute -left-24 bottom-10 w-72 opacity-60" />
      <Aset nama="kilau" className="absolute right-[8%] top-24 w-20" />
      <div className="container-app relative">
        <h2 className="judul text-center text-5xl md:text-6xl xl:text-7xl">
          Pilih <span className="judul-kuning">cara belajarmu</span>
        </h2>
        <ul className="mt-16 grid gap-x-8 gap-y-12 lg:grid-cols-3">
          {programs.map((p, i) => (
            <li key={p.nama} className="kotak relative flex flex-col">
              <p className={`stiker absolute -top-6 left-5 -rotate-3 text-xl ${gaya[i].warna}`}>{gaya[i].stiker}</p>
              <div className="flex h-60 items-center justify-center pt-6">
                <Aset nama={gaya[i].aset} className={`apung ${gaya[i].lebar}`} />
              </div>
              <div className="flex flex-1 flex-col p-6 pt-2">
                <h3 className="font-display text-3xl font-normal uppercase leading-snug tracking-wide">{p.nama}</h3>
                <p className="mt-2 text-lg leading-relaxed">{p.isi}</p>
                <p className="mb-6 mt-3 leading-relaxed text-gray-700">{p.rincian}</p>
                <a
                  href={p.tautan}
                  {...(p.tautan.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="tombol mt-auto bg-[#FFC52E]"
                >
                  {p.tombol}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
