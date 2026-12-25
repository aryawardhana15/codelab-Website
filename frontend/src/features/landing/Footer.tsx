import Image from 'next/image';
import Aset from '@/components/aset/Aset';
import { contactInfo } from '@/shared/data/landingData';

const tautan = [
  { label: contactInfo.instagram, href: contactInfo.instagramLink },
  { label: contactInfo.linkedin, href: contactInfo.linkedinLink },
  { label: 'WhatsApp', href: contactInfo.whatsappLink },
  { label: contactInfo.email, href: `mailto:${contactInfo.email}` },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#1C1405] text-white">
      <div className="container-app relative pb-10 pt-16">
        <div className="flex flex-col items-center gap-10 md:flex-row md:justify-between">
          <div className="flex items-center gap-5">
            <Image src="/codelab-icon-transparent.png" alt="Logo Codelab" width={110} height={117} />
            <p className="judul text-5xl md:text-7xl">
              Codelab <span className="judul-kuning">Indonesia</span>
            </p>
          </div>
          <Aset nama="robot-wisuda" className="apung w-32 md:w-40" />
        </div>
        <ul className="kotak mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 px-6 py-4 font-semibold text-black">
          {tautan.map((t) => (
            <li key={t.href}>
              <a href={t.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                {t.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-white/85">
          © 2025 Codelab Indonesia, unit usaha PT Edumedia Solusi Kreatif, Malang.
        </p>
      </div>
    </footer>
  );
}
