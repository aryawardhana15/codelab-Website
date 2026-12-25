"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import api from "@/lib/api";
import Aset from "@/components/aset/Aset";
import { contactInfo } from "@/shared/data/landingData";

interface EventItem {
  id: number;
  title: string;
  description: string;
  date: string | null;
  thumbnail_image_url: string | null;
  meeting_url: string | null;
  published: boolean;
  created_at: string;
}

const formatDate = (raw: string | null) => {
  if (!raw) return "Tanggal menyusul";
  return new Date(raw).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
};

const formatTime = (raw: string | null) => {
  if (!raw) return null;
  return new Date(raw).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
};

const isUpcoming = (raw: string | null) => {
  if (!raw) return false;
  return new Date(raw).getTime() >= Date.now();
};

export default function EventsSection() {
  const [events, setEvents] = useState<EventItem[] | null>(null);
  const [dipilih, setDipilih] = useState<EventItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let aktif = true;
    api
      .get("/events?limit=6")
      .then((res) => aktif && setEvents(res.data.success ? res.data.data : []))
      .catch(() => aktif && setEvents([]));
    return () => {
      aktif = false;
    };
  }, []);

  useEffect(() => {
    if (dipilih) dialog.current?.showModal();
  }, [dipilih]);

  return (
    <section id="events" className="latar-kotak relative overflow-hidden py-20 lg:py-28">
      <Aset nama="bunga" className="absolute -right-20 -top-10 w-72 opacity-60" />
      <div className="container-app relative">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <h2 className="judul text-5xl md:text-6xl xl:text-7xl">
            Event <span className="judul-kuning">Codelab</span>
          </h2>
          <Aset nama="megafon" className="apung w-40 lg:w-52" />
        </div>

        {events === null && <p className="mt-8 text-lg">Memuat event.</p>}

        {events?.length === 0 && (
          <p className="kotak mt-8 max-w-2xl p-6 text-lg leading-relaxed">
            Belum ada event yang dibuka. Jadwal baru selalu kami umumkan duluan di{" "}
            <a href={contactInfo.instagramLink} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              Instagram {contactInfo.instagram}
            </a>
            .
          </p>
        )}

        {!!events?.length && (
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <li key={event.id}>
                <button type="button" onClick={() => setDipilih(event)} className="kotak group block h-full w-full overflow-hidden text-left transition-transform hover:-translate-y-1">
                  <span className="block aspect-[4/3] overflow-hidden border-b-[3px] border-black bg-lab">
                    {event.thumbnail_image_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={event.thumbnail_image_url} alt="" loading="lazy" className="h-full w-full object-cover" />
                    )}
                  </span>
                  <span className="block px-5 pt-5 text-xl font-bold leading-snug underline-offset-4 group-hover:underline">
                    {event.title}
                  </span>
                  <span className="block px-5 pb-6 pt-1">
                    {formatDate(event.date)}
                    {event.date && !isUpcoming(event.date) && ", sudah selesai"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setDipilih(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        aria-labelledby="judul-event"
        className="w-[min(92vw,42rem)] rounded-2xl border-[3px] border-black bg-krem p-0 backdrop:bg-black/70"
      >
        {dipilih && (
          <div>
            {dipilih.thumbnail_image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={dipilih.thumbnail_image_url} alt="" className="max-h-80 w-full object-cover" />
            )}
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 id="judul-event" className="text-2xl font-semibold leading-snug">{dipilih.title}</h3>
                <button type="button" onClick={() => dialog.current?.close()} aria-label="Tutup" className="-mr-2 -mt-1 p-2">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="mt-2 text-gray-700">
                {formatDate(dipilih.date)}
                {formatTime(dipilih.date) && `, pukul ${formatTime(dipilih.date)} WIB`}
              </p>
              <p className="mt-5 whitespace-pre-wrap leading-relaxed">{dipilih.description}</p>
              {dipilih.meeting_url && !isUpcoming(dipilih.date) && (
                <a href={dipilih.meeting_url} target="_blank" rel="noopener noreferrer" className="tombol mt-6 bg-[#FFC52E]">
                  Lihat postingan event
                </a>
              )}
              {isUpcoming(dipilih.date) && (
                <a href={contactInfo.whatsappLink} target="_blank" rel="noopener noreferrer" className="tombol mt-6 bg-[#FFC52E]">
                  Tanya soal event ini
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
