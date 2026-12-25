import Link from 'next/link';
import Image from 'next/image';
import Aset, { type NamaAset } from '@/components/aset/Aset';
import Gunung from '@/components/aset/Gunung';

interface PanelMasukProps {
    judul: string;
    judulKuning: string;
    isi: string;
    robot: NamaAset;
    hiasan: NamaAset;
}

export default function PanelMasuk({ judul, judulKuning, isi, robot, hiasan }: PanelMasukProps) {
    return (
        <aside className="hidden border-r-[3px] border-black lg:block lg:w-1/2">
            <div className="latar-kuning sticky top-0 flex h-screen flex-col overflow-hidden p-12">
                <Aset nama="sirkuit" segera className="absolute left-1/2 top-4 w-[52rem] max-w-none -translate-x-1/2 opacity-80" />
                <Aset nama="bunga" className="absolute -right-16 top-1/3 w-60 opacity-70" />
                <Aset nama="kilau" className="absolute left-16 top-1/2 w-16" />
                <Link href="/" className="kotak relative z-10 flex items-center gap-3 self-start px-4 py-2">
                    <Image src="/aset/logo-teks.webp" alt="Codelab" width={82} height={68} priority unoptimized />
                </Link>
                <div className="relative z-10 mt-10">
                    <p className="judul text-5xl xl:text-6xl">
                        {judul} <span className="judul-kuning">{judulKuning}</span>
                    </p>
                    <p className="mt-4 max-w-md text-lg font-medium leading-relaxed">{isi}</p>
                </div>
                <div className="relative z-10 mt-auto flex items-end justify-center gap-4 pb-16">
                    <Aset nama={robot} segera className="apung w-[min(46vh,24rem)]" />
                    <Aset nama={hiasan} className="apung-lambat mb-10 w-32" />
                </div>
                <Gunung />
            </div>
        </aside>
    );
}
