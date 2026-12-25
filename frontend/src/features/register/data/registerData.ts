// Register Feature Data

export const registerBranding = {
  title: 'Kode pertamamu',
  titleHighlight: 'mulai di sini',
  subtitle: 'Akun pelajar gratis dan langsung aktif setelah kamu mendaftar.',
};

export const registerFormConfig = {
  title: 'Buat akun',
  loginLink: {
    text: 'Sudah punya akun?',
    linkText: 'Masuk',
    href: '/login',
  },
  submitButtonText: 'Daftar gratis',
  loadingText: 'Membuat akun',
};

export const roleOptions = [
  { value: 'pelajar', label: 'Pelajar, ingin belajar coding' },
  { value: 'mentor', label: 'Mentor, ingin mengajar' },
];

export const mentorFieldsConfig = {
  title: 'Informasi Mentor',
  optional: '(opsional)',
  fields: {
    cv_url: {
      label: 'Link CV/Portfolio',
      placeholder: 'https://drive.google.com/...',
      helper: 'Google Drive, Dropbox, atau platform lainnya',
    },
    expertise: {
      label: 'Keahlian',
      placeholder: 'JavaScript, React, Node.js',
      helper: 'Pisahkan dengan koma',
    },
    experience: {
      label: 'Pengalaman',
      placeholder: '5 tahun pengalaman sebagai Full Stack Developer...',
    },
  },
};

export const registerValidation = {
  name: {
    required: 'Nama wajib diisi',
  },
  email: {
    required: 'Email wajib diisi',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Email tidak valid',
    },
  },
  password: {
    required: 'Password wajib diisi',
    minLength: {
      value: 8,
      message: 'Password minimal 8 karakter',
    },
  },
  confirmPassword: {
    required: 'Konfirmasi password wajib diisi',
  },
};
