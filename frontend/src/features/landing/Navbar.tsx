'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Codelab Studio', href: '#studio' },
  { name: 'Program', href: '#programs' },
  { name: 'Event', href: '#events' },
  { name: 'Cerita peserta', href: '#testimonials' },
  { name: 'Kontak', href: '#contact' },
];

export default function Navbar() {
  const [terbuka, setTerbuka] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 text-black sm:px-6">
      <nav className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between rounded-2xl border-[3px] border-black bg-krem px-3 shadow-[5px_5px_0_#000] sm:px-5" aria-label="Utama">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/aset/logo-teks.webp" alt="Codelab" width={57} height={47} priority unoptimized />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="font-semibold underline-offset-8 hover:underline">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/login" className="tombol bg-[#FFC52E] px-5 py-1.5">
            Masuk
          </Link>
          <button
            type="button"
            onClick={() => setTerbuka(!terbuka)}
            aria-expanded={terbuka}
            aria-controls="menu-hp"
            aria-label={terbuka ? 'Tutup menu' : 'Buka menu'}
            className="p-2 lg:hidden"
          >
            {terbuka ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {terbuka && (
        <div id="menu-hp" className="kotak mt-3 lg:hidden">
          <div className="flex flex-col px-5 py-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setTerbuka(false)} className="py-3 text-lg font-medium">
                {link.name}
              </a>
            ))}
            <Link href="/register" className="tombol my-3 bg-[#1FA971] text-white">
              Daftar gratis
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
