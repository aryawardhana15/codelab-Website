// Login Feature Data

export const loginBranding = {
  title: 'Lanjut dari',
  titleHighlight: 'materi terakhirmu',
  subtitle: 'Progres, XP, dan obrolan dengan mentor masih tersimpan.',
};

export const loginFormConfig = {
  title: 'Masuk ke akunmu',
  registerLink: {
    text: 'Belum punya akun?',
    linkText: 'Daftar gratis',
    href: '/register',
  },
  forgotPasswordText: 'Lupa password?',
  rememberMeText: 'Ingat saya',
  submitButtonText: 'Masuk',
  loadingText: 'Sedang masuk',
};

export const loginValidation = {
  email: {
    required: 'Email wajib diisi',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: 'Email tidak valid',
    },
  },
  password: {
    required: 'Password wajib diisi',
  },
};
