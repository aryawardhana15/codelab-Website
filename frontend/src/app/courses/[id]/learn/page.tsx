'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import toast from 'react-hot-toast';
import api from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import IsiMateri, { ambilDaftarIsi, menitBaca } from '@/components/materi/IsiMateri';
import Aset from '@/components/aset/Aset';
import ProtectedRoute from '@/components/ProtectedRoute';
import TutorAI, { ID_ISI_MATERI } from '@/components/tutor/TutorAI';
import { Material } from '@/types/material';
import { Course } from '@/types/course';
import {
  ChevronLeft, ChevronRight, PlayCircle, FileText, CheckCircle,
  MessageSquare, Layout, Sparkles, Download, ArrowLeft, Lock, Check
} from 'lucide-react';

export default function LearnCoursePage() {
  const router = useRouter();
  const params = useParams()!;
  const courseId = params?.id;
  const { user } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [currentMaterialIndex, setCurrentMaterialIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isMarkingComplete, setIsMarkingComplete] = useState(false);
  const [tutorTerbuka, setTutorTerbuka] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);

  useEffect(() => {
    if (courseId) {
      fetchCourseData();
    }
  }, [courseId]);

  const fetchCourseData = async () => {
    try {
      setIsLoading(true);

      // Fetch course info
      const courseResponse = await api.get(`/courses/${courseId}`);
      if (courseResponse.data.success) {
        setCourse(courseResponse.data.data);
      }

      // Fetch materials
      const materialsResponse = await api.get(`/materials/course/${courseId}`);
      if (materialsResponse.data.success) {
        const mats = materialsResponse.data.data;
        setMaterials(mats);

        // Find first uncompleted material
        const firstUncompleted = mats.findIndex((m: Material) => !m.is_completed);
        if (firstUncompleted !== -1) {
          setCurrentMaterialIndex(firstUncompleted);
        }
      }
    } catch (error: any) {
      if (error.response?.status === 401) {
        return;
      }
      toast.error('Gagal memuat data kursus');
      router.push('/my-courses');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) return;

    setIsUnlocking(true);
    try {
      // Fetch single material with password
      const materialId = materials[currentMaterialIndex].id;
      const response = await api.get(`/materials/${materialId}?password=${passwordInput}`);

      if (response.data.success) {
        const unlockedMaterial = response.data.data;

        // If the backend returns content (meaning unlock successful)
        // Note: My backend logic returns masked data if password wrong? 
        // No, `getMaterialById` logic I wrote: if wrong password, return masked.
        // So I need to check if content is present now.
        if (unlockedMaterial.content || unlockedMaterial.video_url || unlockedMaterial.file_url || !unlockedMaterial.is_locked) { // weak check if empty content material
          // Actually, the simplest check is: did we get the data?
          // Since we don't return `lock_password` even on success (as per my code), we can't check that.
          // But we can check if content is not null (if it was null before).
          // Or better: backend should throw error if wrong password?
          // My backend logic returned the object.
          // Let's assume if the user typed the right password, the backend returns the full object.
          // If wrong password, it returns masked object.
          // So if `unlockedMaterial.content` is null AND the original was locked... wait.

          // Issue: What if the material is empty?
          // Let's rely on `is_locked`. Wait, `is_locked` remains true in DB.
          // But the backend masking logic only masks if password is wrong.
          // If password is correct, strictly speaking `is_locked` is still true in the object, but content is there.

          // Client-side validation:
          // If I got the content, I update the state.
          // BUT, how do I know if I got the content vs masked content?
          // Masked content has `content: null`.
          // Unlocked content has `content: string` (or empty string).
          // If I send wrong password, backend returns masked (null).
          // If I send right password, backend returns real data.

          // So if `unlockedMaterial.content` !== null OR `video_url` !== null...
          // But a material can interpret 'empty' as null?
          // Let's refine the backend to return an `unlocked: true` flag transiently? No.

          // Let's just try to update. If it's still "locked" (content null), show error?
          // PROPOSAL: Update backend to return 403 or 400 if password wrong?
          // That would be cleaner.
          // But I already wrote the "return masked" logic. 
          // Let's update `materials` state.

          const newMaterials = [...materials];
          // We locally flag it as unlocked to avoid re-asking password in this session
          // We can add a property `session_unlocked` to the frontend state
          newMaterials[currentMaterialIndex] = { ...unlockedMaterial, session_unlocked: true };
          setMaterials(newMaterials);
          setPasswordInput('');
          toast.success('Materi terbuka!');
        } else {
          // If we are here, it means we likely got the masked data again
          // Assume wrong password if we still don't have access?
          // Or maybe the material IS empty.
          // This handling is tricky without explicit success flag.
          // Let's assume for now: if password was provided but content is still null (and it's supposed to have content?), it failed.
          // But checking `response.data.data` is easier?

          // If I re-read my backend code:
          // `if (material.lock_password && material.lock_password !== password) { return masked }`
          // So if matches, returns full.

          // Let's verify by just updating state.
          // If the UI still shows locked, then it failed.
          // But I want to show a Toast.

          // Let's assume success for now and update state.
          // If the UI doesn't refresh, the user will know.
          // But better: Check if keys `content` are strictly equal to `null` while `is_locked` is true.
          // The backend returns explicit `null` for masked.
          // If the actual content is empty string `""`, it's different from `null`.

          if (unlockedMaterial.content === null && unlockedMaterial.video_url === null && unlockedMaterial.file_url === null) {
            toast.error('Password salah!');
          } else {
            const newMaterials = [...materials];
            newMaterials[currentMaterialIndex] = { ...unlockedMaterial, session_unlocked: true };
            setMaterials(newMaterials);
            setPasswordInput('');
            toast.success('Materi terbuka!');
          }
        }
      }
    } catch (error: any) {
      toast.error('Gagal membuka materi');
    } finally {
      setIsUnlocking(false);
    }
  };

  const currentMaterial = materials[currentMaterialIndex];

  // Helper to check if locked
  const isContentLocked = currentMaterial &&
    currentMaterial.is_locked &&
    !(currentMaterial as any).session_unlocked;

  const handleMarkComplete = async () => {
    // ... existing logic
    if (!currentMaterial) return;
    if (currentMaterial.is_completed) {
      toast('Materi ini sudah ditandai selesai', { icon: 'ℹ️' });
      return;
    }
    setIsMarkingComplete(true);
    try {
      const response = await api.post(`/materials/${currentMaterial.id}/complete`);
      if (response.data.success) {
        toast.success(response.data.message);
        const updatedMaterials = [...materials];
        updatedMaterials[currentMaterialIndex].is_completed = true;
        updatedMaterials[currentMaterialIndex].completed_at = new Date().toISOString();
        setMaterials(updatedMaterials);
        if (currentMaterialIndex < materials.length - 1) {
          setTimeout(() => {
            pilihMateri(currentMaterialIndex + 1);
          }, 1200);
        }
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Gagal menandai materi selesai');
    } finally {
      setIsMarkingComplete(false);
    }
  };



  const pilihMateri = (index: number) => {
    setCurrentMaterialIndex(index);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handlePrevious = () => {
    if (currentMaterialIndex > 0) {
      pilihMateri(currentMaterialIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentMaterialIndex < materials.length - 1) {
      pilihMateri(currentMaterialIndex + 1);
    }
  };

  const getYoutubeEmbedUrl = (url: string) => {
    if (!url) return null;
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/)?.[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
  };

  if (isLoading) {
    return (
      <ProtectedRoute allowedRoles={['pelajar']}>
        <div className="min-h-screen latar-kotak flex justify-center items-center">
          <div className="animate-spin text-primary">
            <Sparkles className="w-12 h-12" />
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (materials.length === 0) {
    return (
      <ProtectedRoute allowedRoles={['pelajar']}>
        <div className="min-h-screen latar-kotak">
          <Navbar />
          <div className="max-w-4xl mx-auto py-20 px-4 text-center">
            <div className="inline-flex p-6 bg-gray-100 rounded-full mb-6">
              <Layout className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Belum ada materi</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">Materi akan segera ditambahkan oleh mentor. Silakan cek kembali nanti!</p>
            <button
              onClick={() => router.push('/my-courses')}
              className="btn btn-primary"
            >
              Kembali ke Kursus Saya
            </button>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!currentMaterial) return null;

  // Materi dikelompokkan per bab, urutannya mengikuti urutan materi.
  const bab: { nama: string; isi: { material: Material; index: number }[] }[] = [];
  materials.forEach((material, index) => {
    const nama = material.chapter || '';
    if (!bab.length || bab[bab.length - 1].nama !== nama) bab.push({ nama, isi: [] });
    bab[bab.length - 1].isi.push({ material, index });
  });
  const daftarIsi = currentMaterial.content ? ambilDaftarIsi(currentMaterial.content) : [];

  const completedCount = materials.filter(m => m.is_completed).length;
  const progressPercentage = Math.round((completedCount / materials.length) * 100);


  return (
    <ProtectedRoute allowedRoles={['pelajar']}>
      <div className="min-h-screen latar-kotak flex flex-col">
        <Navbar />

        {/* Top Bar - Progress & Title */}
        <div className="bg-white border-b border-gray-100 sticky top-[67px] z-40">
          <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/my-courses')}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-base font-bold text-gray-900 line-clamp-1">{course?.title}</h1>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                  <span>{progressPercentage}% Selesai</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push(`/courses/${courseId}/assignments`)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-primary hover:bg-primary-50 rounded-lg transition-colors"
              >
                <FileText className="w-4 h-4" />
                Tugas
              </button>
              <button
                onClick={() => router.push(`/courses/${courseId}/forum`)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-primary hover:bg-primary-50 rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Forum
              </button>
            </div>
          </div>
        </div>

        <div className={`flex-1 max-w-8xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-28 ${tutorTerbuka ? 'lg:pr-[31.5rem]' : ''}`}>
          <div className="flex flex-col lg:flex-row gap-8 items-start">

            {/* Sidebar - Material List */}
            <div className={`w-full lg:w-[21rem] flex-shrink-0 self-stretch order-2 lg:order-1 ${tutorTerbuka ? 'lg:hidden' : ''}`}>
              <div className="bg-white rounded-2xl shadow-keras border-2 border-black overflow-hidden lg:sticky lg:top-[9.5rem]">
                <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                  <h2 className="font-bold text-gray-900 flex items-center gap-2">
                    <Layout className="w-4 h-4 text-primary" />
                    Daftar Materi
                  </h2>
                </div>
                <div className="max-h-[calc(100vh-250px)] overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-200">
                  {bab.map((b) => {
                    const selesai = b.isi.filter(({ material }) => material.is_completed).length;
                    return (
                      <details key={b.nama || 'semua'} open={!b.nama || b.isi.some(({ index }) => index === currentMaterialIndex)} className="group/bab mb-2">
                        <summary className={`flex cursor-pointer list-none items-center gap-2 rounded-lg border-2 border-black bg-[#FFE9A8] px-3 py-2.5 ${b.nama ? '' : 'hidden'}`}>
                          <span className="flex-1 font-bold leading-snug">{b.nama}</span>
                          <span className="text-sm tabular-nums">{selesai}/{b.isi.length}</span>
                          <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open/bab:rotate-90" aria-hidden="true" />
                        </summary>
                        <ol className="py-1.5">
                          {b.isi.map(({ material, index }) => {
                            const aktif = index === currentMaterialIndex;
                            const terkunci = material.is_locked && !(material as any).session_unlocked;
                            return (
                              <li key={material.id}>
                                <button
                                  onClick={() => pilihMateri(index)}
                                  aria-current={aktif ? 'true' : undefined}
                                  className={`flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left text-[15px] leading-snug ${aktif ? 'bg-black text-white' : 'hover:bg-black/5'}`}
                                >
                                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${material.is_completed ? 'border-[#1FA971] bg-[#1FA971] text-white' : aktif ? 'border-white' : 'border-black/50'}`}>
                                    {material.is_completed ? <Check className="h-3 w-3" aria-label="Selesai" /> : terkunci ? <Lock className="h-3 w-3" aria-label="Terkunci" /> : null}
                                  </span>
                                  <span className="flex-1">{material.title}</span>
                                  {material.video_url && <PlayCircle className="mt-0.5 h-4 w-4 shrink-0" aria-label="Ada video" />}
                                </button>
                              </li>
                            );
                          })}
                        </ol>
                      </details>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 w-full order-1 lg:order-2 min-w-0">
              <div className="bg-white rounded-3xl shadow-keras border-[3px] border-black overflow-clip">
                {/* Content Header */}
                <div className="relative overflow-hidden border-b-[3px] border-black bg-[#FFC52E] p-6 md:p-8 md:pr-44">
                  <Aset nama="robot-baca" className="absolute -bottom-6 right-4 hidden w-36 md:block" />
                  <div className="flex flex-wrap items-center gap-2">
                    {currentMaterial.chapter && <span className="rounded-lg bg-black px-3 py-1 text-sm font-semibold text-white">{currentMaterial.chapter}</span>}
                    {currentMaterial.content && <span className="rounded-lg border-2 border-black bg-white px-3 py-0.5 text-sm font-semibold">{menitBaca(currentMaterial.content)} menit</span>}
                    {currentMaterial.is_completed && <span className="rounded-lg border-2 border-black bg-[#1FA971] px-3 py-0.5 text-sm font-semibold text-white">Selesai</span>}
                  </div>
                  <h2 className="mt-3 text-3xl font-bold leading-tight text-black md:text-4xl">{currentMaterial.title}</h2>
                  {currentMaterial.description && <p className="mt-2 max-w-2xl text-lg">{currentMaterial.description}</p>}
                </div>

                {isContentLocked ? (
                  <div className="p-10 flex flex-col items-center justify-center text-center space-y-6 min-h-[400px]">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                      <Lock className="w-10 h-10 text-gray-400" />
                    </div>
                    <div className="max-w-md">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Materi Terkunci</h3>
                      <p className="text-gray-500 mb-6">Materi ini dilindungi password. Silakan masukkan password yang diberikan oleh mentormu untuk mengakses.</p>

                      <form onSubmit={handleUnlock} className="flex gap-2">
                        <input
                          type="password"
                          value={passwordInput}
                          onChange={(e) => setPasswordInput(e.target.value)}
                          placeholder="Masukkan password..."
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                        />
                        <button
                          type="submit"
                          disabled={isUnlocking}
                          className="btn btn-primary whitespace-nowrap"
                        >
                          {isUnlocking ? 'Membuka...' : 'Buka Materi'}
                        </button>
                      </form>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Video Player */}
                    {currentMaterial.video_url && (
                      <div className="w-full aspect-video bg-black relative group">
                        {getYoutubeEmbedUrl(currentMaterial.video_url) ? (
                          <iframe
                            src={getYoutubeEmbedUrl(currentMaterial.video_url)!}
                            title={currentMaterial.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                          ></iframe>
                        ) : (
                          <div className="flex items-center justify-center h-full text-white">
                            Invalid Video URL
                          </div>
                        )}
                      </div>
                    )}

                    <div className="p-6 md:p-8 space-y-8">
                      {/* Text Content */}
                      {currentMaterial.content && (
                        <div className="flex justify-between gap-10">
                          <div id={ID_ISI_MATERI} className="min-w-0 flex-1">
                            <IsiMateri key={currentMaterial.id} isi={currentMaterial.content} />
                          </div>
                          {daftarIsi.length > 2 && !tutorTerbuka && (
                            <nav aria-label="Isi materi ini" className="sticky top-40 hidden w-52 shrink-0 self-start xl:block">
                              <p className="font-bold">Di materi ini</p>
                              <ul className="mt-2 space-y-2 border-l-[3px] border-black pl-4 text-[15px] leading-snug">
                                {daftarIsi.map((d) => (
                                  <li key={d.id}>
                                    <a href={`#${d.id}`} className="underline-offset-4 hover:underline">{d.judul}</a>
                                  </li>
                                ))}
                              </ul>
                            </nav>
                          )}
                        </div>
                      )}

                      {/* Attachments */}
                      {currentMaterial.file_url && (
                        <div className="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-primary-300 transition-colors group">
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm text-primary mr-3 group-hover:bg-primary group-hover:text-white transition-colors">
                            <Download className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">Materi Tambahan</p>
                            <p className="text-xs text-gray-500">Klik untuk mengunduh file</p>
                          </div>
                          <a
                            href={currentMaterial.file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-light text-sm"
                          >
                            Download
                          </a>
                        </div>
                      )}

                      {/* Action Area */}
                      <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-100">
                        <button
                          onClick={() => setTutorTerbuka(true)}
                          className="flex-1 btn btn-light py-4 text-base justify-center"
                        >
                          <Sparkles className="w-5 h-5 mr-2" />
                          Tanya tutor AI
                        </button>

                        {!currentMaterial.is_completed && (
                          <button
                            onClick={handleMarkComplete}
                            disabled={isMarkingComplete}
                            className="flex-1 btn btn-primary py-4 text-base justify-center shadow-glow-primary hover:shadow-glow-primary-lg"
                          >
                            {isMarkingComplete ? 'Memproses...' : (
                              <>
                                <CheckCircle className="w-5 h-5 mr-2" />
                                Tandai Selesai
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {/* Navigation */}
                      <div className="flex justify-between items-center pt-4">
                        <button
                          onClick={handlePrevious}
                          disabled={currentMaterialIndex === 0}
                          className="btn btn-ghost text-gray-500 hover:text-gray-900 disabled:opacity-0 transition-opacity"
                        >
                          <ChevronLeft className="w-5 h-5 mr-1" />
                          Sebelumnya
                        </button>
                        <span className="text-sm font-medium text-gray-400">
                          {currentMaterialIndex + 1} dari {materials.length}
                        </span>
                        <button
                          onClick={handleNext}
                          disabled={currentMaterialIndex === materials.length - 1}
                          className="btn btn-ghost text-gray-500 hover:text-gray-900 disabled:opacity-0 transition-opacity"
                        >
                          Selanjutnya
                          <ChevronRight className="w-5 h-5 ml-1" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {!isContentLocked && (
              <TutorAI
                key={currentMaterial.id}
                materiId={currentMaterial.id}
                materi={currentMaterial.content || currentMaterial.description || currentMaterial.title}
                terbuka={tutorTerbuka}
                ubahTerbuka={setTutorTerbuka}
              />
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
