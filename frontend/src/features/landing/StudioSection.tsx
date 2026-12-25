import Link from 'next/link';
import Aset, { type NamaAset } from '@/components/aset/Aset';
import Jendela from '@/components/aset/Jendela';

const angka = [
  { nilai: '3.000+', isi: 'peserta program dan bimbingan' },
  { nilai: '163', isi: 'sekolah dan kampus asal peserta' },
  { nilai: '935', isi: 'peserta TechSprint Innovation Cup 2026' },
];

const fitur: { nama: string; isi: string; aset: NamaAset; lebar: string; warna: string }[] = [
  {
    nama: 'Tutor AI',
    isi: 'Menjawab sesuai materi yang sedang kamu buka, membuat soal latihan, dan menilai jawabanmu.',
    aset: 'otak',
    lebar: 'w-36',
    warna: 'bg-[#FFD3DC]',
  },
  {
    nama: 'Mentor',
    isi: 'Kirim pesan ke mentor kursusmu kalau masih bingung. Mentor juga melihat progres belajarmu.',
    aset: 'robot-wisuda',
    lebar: 'w-32',
    warna: 'bg-[#BFE3FF]',
  },
  {
    nama: 'Misi dan XP',
    isi: 'Selesaikan misi harian dan mingguan, naik level, dan kumpulkan badge.',
    aset: 'piala',
    lebar: 'w-36',
    warna: 'bg-[#C9F2D6]',
  },
];

const kursus = [
  'Basic Coding dengan Python', 'Web Development', 'Java dasar', 'Data Analytics', 'Machine Learning', 'AI untuk Pelajar',
  'AI Agent tanpa coding', 'UI/UX Design', 'Cyber Security', 'Digital Business', 'Tech Career',
];

export default function StudioSection() {
  return (
    <>
      <section aria-label="Codelab dalam angka" className="relative z-10 border-b-[3px] border-black bg-black">
        <dl className="container-app grid gap-8 py-10 text-white sm:grid-cols-3">
          {angka.map((a) => (
            <div key={a.nilai} className="flex flex-col-reverse">
              <dt className="mt-1 max-w-[16rem] text-lg">{a.isi}</dt>
              <dd className="font-display text-6xl leading-tight text-[#FFC52E] lg:text-7xl">{a.nilai}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="studio" className="latar-kotak relative overflow-hidden py-20 lg:py-28">
        <Aset nama="kilau-kuning" className="absolute right-[4%] top-16 w-20" />
        <div className="container-app relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <h2 className="judul text-5xl md:text-6xl xl:text-7xl">
                Jawabanmu dinilai <span className="judul-kuning">saat itu juga</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed">
                Di Codelab Studio kamu tidak cuma menonton. Tiap materi bisa langsung kamu latih, dan kamu tahu bagian
                mana yang masih keliru.
              </p>
              <Aset nama="robot-baca" className="apung-lambat mx-auto mt-8 w-64 lg:mx-0 lg:w-80" />
            </div>

            <div className="relative">
              <Jendela judul="codelabstudio.cloud">
                <div className="space-y-5 p-5 text-lg leading-relaxed sm:p-7">
                  <div>
                    <p className="font-bold">Soal latihan</p>
                    <p>Apa beda let dan const di JavaScript?</p>
                  </div>
                  <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-none border-[3px] border-black bg-[#BFE3FF] px-5 py-3">
                    let bisa diubah, const tidak bisa diisi ulang.
                  </p>
                  <div className="flex items-end gap-3">
                    <Aset nama="robot-lambai" className="w-16 shrink-0 sm:w-20" />
                    <p className="rounded-2xl rounded-bl-none border-[3px] border-black bg-[#FFE27A] px-5 py-3">
                      Jawaban sudah tepat: let dapat diubah, sementara const tidak dapat diisi ulang setelah deklarasi.
                    </p>
                  </div>
                  <p className="text-sm">Contoh penilaian dari tutor AI.</p>
                </div>
              </Jendela>
              <p className="stiker absolute -right-2 -top-8 rotate-6 bg-[#1FA971] text-3xl text-white sm:-right-5">Nilai 95</p>
            </div>
          </div>

          <ul className="mt-20 grid gap-8 md:grid-cols-3">
            {fitur.map((f) => (
              <li key={f.nama} className="kotak overflow-hidden">
                <div className={`flex h-52 items-center justify-center border-b-[3px] border-black ${f.warna}`}>
                  <Aset nama={f.aset} className={`apung ${f.lebar}`} />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-3xl font-normal uppercase tracking-wide">{f.nama}</h3>
                  <p className="mt-2 leading-relaxed">{f.isi}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="kotak relative mt-12 bg-[#FFC52E] p-6 sm:p-9 lg:pr-72">
            <h3 className="font-display text-3xl font-normal uppercase tracking-wide sm:text-4xl">11 kursus, dari nol sampai punya proyek</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {kursus.map((k) => (
                <li key={k} className="rounded-lg border-2 border-black bg-white px-3.5 py-1.5 font-semibold">{k}</li>
              ))}
            </ul>
            <Link href="/register" className="tombol mt-7 bg-[#1FA971] text-white">Mulai belajar gratis</Link>
            <Aset nama="folder-ai" className="apung absolute -right-2 bottom-6 hidden w-64 lg:block" />
          </div>
        </div>
      </section>
    </>
  );
}
