/**
 * Central SEO / site configuration.
 * Override the base URL per environment with NEXT_PUBLIC_SITE_URL.
 */
export const siteConfig = {
  name: 'Codelab',
  shortName: 'Codelab',
  // Production domain — keep in sync with the deployed host.
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://codelabstudio.cloud',
  title: 'Codelab: belajar coding sambil bikin sesuatu',
  description:
    'Belajar coding lewat latihan dengan tutor AI, kelas, dan mentor yang siap membantu. Untuk pelajar, mahasiswa, sekolah, dan kampus di Indonesia.',
  // Brand orange — used for the browser theme color and PWA manifest.
  themeColor: '#FBBA45',
  locale: 'id_ID',
  keywords: [
    'belajar coding',
    'kursus IT online',
    'belajar programming',
    'bootcamp IT Indonesia',
    'kursus pemrograman',
    'komunitas IT',
    'gamifikasi belajar',
    'Codelab',
    'Codelab Indonesia',
  ],
  ogImage: '/codelab-icon-transparent.png',
  social: {
    instagram: 'https://instagram.com/codelab_idn',
    linkedin: 'https://linkedin.com/company/codelab-indonesia',
  },
  email: 'codelab.idn@gmail.com',
} as const;
