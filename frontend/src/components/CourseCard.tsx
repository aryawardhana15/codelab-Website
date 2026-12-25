'use client';

import { Course } from '@/types/course';
import { useRouter } from 'next/navigation';
import Aset, { type NamaAset } from '@/components/aset/Aset';
import { Play, Info, UserPlus } from 'lucide-react';

const SAMPUL: { aset: NamaAset; warna: string }[] = [
  { aset: 'python', warna: 'bg-[#BFE3FF]' },
  { aset: 'folder-ai', warna: 'bg-[#C9F2D6]' },
  { aset: 'otak', warna: 'bg-[#FFE9A8]' },
  { aset: 'folder', warna: 'bg-[#FFD3DC]' },
  { aset: 'robot-baca', warna: 'bg-[#E3D9FF]' },
];

/** Kursus tanpa thumbnail memakai aset Codelab: Python selalu logo Python, sisanya bergiliran. */
const pilihSampul = (c: Course) =>
  /python/i.test(c.title) ? SAMPUL[0] : SAMPUL[1 + (Number(c.id) % (SAMPUL.length - 1))];

interface CourseCardProps {
  course: Course;
  onEnroll?: (courseId: number) => void;
  showActions?: boolean;
}

export default function CourseCard({ course, onEnroll, showActions = true }: CourseCardProps) {
  const router = useRouter();
  const sampul = pilihSampul(course);

  const difficultyText = {
    beginner: 'Pemula',
    intermediate: 'Menengah',
    advanced: 'Mahir'
  };

  const difficultyStyles = {
    beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    intermediate: 'bg-secondary-50 text-yellow-700 border-secondary-200',
    advanced: 'bg-red-50 text-red-700 border-red-200'
  };

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-keras transform hover:-translate-y-1 transition-all duration-500 ease-out border-2 border-black flex flex-col h-full">
      {/* Thumbnail */}
      <div className="relative h-52 overflow-hidden border-b-2 border-black bg-gray-100 shrink-0">
        {course.thumbnail_url ? (
          <img
            src={course.thumbnail_url}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
          />
        ) : (
          <div className={`flex h-full w-full items-center justify-center ${sampul.warna}`}>
            <Aset nama={sampul.aset} className="max-h-40 w-auto pt-6" />
          </div>
        )}


        {/* Price Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className={`px-3 py-1.5 rounded-xl border-2 border-black flex items-center gap-2 ${course.price > 0
              ? 'bg-white text-black'
              : 'bg-[#1FA971] text-white'
            }`}>
            <span className="text-sm font-extrabold tracking-wide">
              {course.price > 0 ? `Rp ${Number(course.price).toLocaleString('id-ID')}` : 'GRATIS'}
            </span>
          </div>
        </div>

        {/* Category Badge */}
        {course.category && (
          <div className="absolute top-4 left-4 z-10">
            <div className="bg-black px-3 py-1.5 rounded-xl">
              <span className="text-xs font-bold text-white tracking-wider uppercase">
                {course.category}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative p-6 flex flex-col flex-1">
        {/* Level & Education Badges */}
        <div className="mb-4 flex flex-wrap gap-2 items-center">
          <div className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 ${difficultyStyles[course.difficulty]}`}>
            <div className={`w-2 h-2 rounded-full ${course.difficulty === 'beginner' ? 'bg-emerald-500' :
                course.difficulty === 'intermediate' ? 'bg-secondary-500' :
                  'bg-red-500'
              }`}></div>
            {difficultyText[course.difficulty]}
          </div>

          {course.education_level && (
            <span className="text-[11px] text-primary-700 font-bold bg-primary-50 px-3 py-1.5 rounded-xl border border-primary-100 uppercase tracking-wider">
              {course.education_level}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-snug group-hover:text-primary transition-colors cursor-pointer flex-grow"
          onClick={() => router.push(`/courses/${course.id}`)}
        >
          {course.title}
        </h3>

        {/* Mentor Info */}
        <div className="flex items-center gap-3 mb-6 pt-4 border-t border-gray-50 mt-auto">
          <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-primary">
            <div className="w-full h-full rounded-full bg-white overflow-hidden p-[2px]">
              {course.mentor_photo ? (
                <img src={course.mentor_photo} alt={course.mentor_name} className="w-full h-full object-cover rounded-full" />
              ) : (
                <div className="w-full h-full bg-primary-50 flex items-center justify-center text-xs font-bold text-primary rounded-full">
                  {course.mentor_name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">Mentor</span>
            <span className="text-sm font-bold text-gray-800 line-clamp-1 group-hover:text-primary transition-colors">{course.mentor_name || 'Unknown'}</span>
          </div>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex gap-4">
            <button
              onClick={() => router.push(`/courses/${course.id}`)}
              className="flex-1 group/btn relative overflow-hidden rounded-xl bg-white text-black font-bold text-sm py-3 border-2 border-black hover:bg-gray-100 active:scale-95"
            >
              <div className="flex items-center justify-center gap-2.5 relative z-10">
                <Info className="w-4.5 h-4.5 text-gray-400 group-hover/btn:text-gray-900 transition-colors" />
                Detail
              </div>
            </button>

            {course.isEnrolled ? (
              <button
                onClick={() => router.push(`/courses/${course.id}/learn`)}
                className="flex-1 group/btn relative overflow-hidden rounded-xl bg-[#FFC52E] text-black font-bold text-sm py-3 border-2 border-black hover:bg-lab-dark active:scale-95"
              >
                <div className="flex items-center justify-center gap-2.5 relative z-10">
                  <Play className="w-4.5 h-4.5 fill-current" />
                  Lanjut
                </div>
              </button>
            ) : (
              onEnroll && (
                <button
                  onClick={() => onEnroll(course.id)}
                  className="flex-1 group/btn relative overflow-hidden rounded-xl bg-[#FFC52E] text-black font-bold text-sm py-3 border-2 border-black hover:bg-lab-dark active:scale-95"
                >
                  <div className="flex items-center justify-center gap-2.5 relative z-10">
                    <UserPlus className="w-4.5 h-4.5" />
                    Gabung
                  </div>
                </button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
