import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ========================================
      // CODELAB DESIGN SYSTEM - COLOR PALETTE
      // ========================================
      colors: {
        // Kuning dari titik di logo Codelab
        lab: { DEFAULT: '#FBBA45', dark: '#F2A71D', pale: '#FFF1D2' },
        krem: '#FFFBEF',
        // Biru dinding kelas Codelab
        kelas: { DEFAULT: '#1556A6', dark: '#0E3F7C' },
        primary: {
          DEFAULT: '#A35F00',
          50: '#FFF9EC',
          100: '#FFF1D2',
          200: '#FFE3A8',
          300: '#FDD077',
          400: '#FBBA45',
          500: '#F2A71D',
          600: '#8A5000',
          700: '#734300',
          800: '#5A3400',
          900: '#3D2400',
        },
        secondary: {
          DEFAULT: '#FBBA45',
          50: '#FFF9EC',
          100: '#FFF1D2',
          200: '#FFE3A8',
          300: '#FDD077',
          400: '#FBBA45',
          500: '#FBBA45',
          600: '#F2A71D',
          700: '#A35F00',
          800: '#734300',
          900: '#3D2400',
        },
        // Neutral Colors - Light Theme
        light: {
          DEFAULT: '#FFFFFF',
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
        // Accent Colors
        accent: {
          navy: '#1E3A8A',
          orange: {
            light: '#FFB84D',
            DEFAULT: '#FF9933',
            dark: '#E67E22',
          },
          yellow: {
            light: '#FFE082',
            DEFAULT: '#F4B400',
            gold: '#FFD700',
          },
        },
        // Semantic Colors
        success: {
          DEFAULT: '#22C55E',
          light: '#4ADE80',
          dark: '#16A34A',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          dark: '#D97706',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#F87171',
          dark: '#DC2626',
        },
        info: {
          DEFAULT: '#3B82F6',
          light: '#60A5FA',
          dark: '#2563EB',
        },
      },
      // ========================================
      // GRADIENTS (via backgroundImage)
      // ========================================
      backgroundImage: {
        // Primary Gradients
        'gradient-primary': 'linear-gradient(0deg, #000000, #000000)',
        'gradient-primary-hover': 'linear-gradient(0deg, #1F2937, #1F2937)',
        'gradient-primary-horizontal': 'linear-gradient(0deg, #000000, #000000)',

        // Orange Gradients
        'gradient-orange': 'linear-gradient(0deg, #A35F00, #A35F00)',
        'gradient-orange-reverse': 'linear-gradient(0deg, #A35F00, #A35F00)',

        // Yellow/Gold Gradients
        'gradient-gold': 'linear-gradient(0deg, #FBBA45, #FBBA45)',
        'gradient-gold-reverse': 'linear-gradient(0deg, #FBBA45, #FBBA45)',

        // Light Gradients
        'gradient-light': 'linear-gradient(180deg, #F9FAFB 0%, #FFFFFF 100%)',
        'gradient-light-gray': 'linear-gradient(180deg, #E5E7EB 0%, #F9FAFB 100%)',

        // Radial Gradients
        'gradient-radial-primary': 'linear-gradient(0deg, #000000, #000000)',
        'gradient-radial-light': 'radial-gradient(circle, #F9FAFB 0%, #FFFFFF 100%)',

        // Diagonal Gradients
        'gradient-diagonal': 'linear-gradient(0deg, #000000, #000000)',
        'gradient-diagonal-light': 'linear-gradient(135deg, #F9FAFB 0%, #E5E7EB 100%)',
      },
      // ========================================
      // TYPOGRAPHY
      // ========================================
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        code: ['var(--font-code)', 'monospace'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'display-sm': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      // ========================================
      // SPACING & SIZING
      // ========================================
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      // ========================================
      // BORDERS & RADIUS
      // ========================================
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      // ========================================
      // SHADOWS
      // ========================================
      boxShadow: {
        keras: '4px 4px 0 #000',
        'glow-primary': 'none',
        'glow-secondary': 'none',
        'glow-primary-lg': 'none',
        'card': 'none',
        'card-hover': 'none',
        'inner-glow': 'inset 0 2px 4px 0 rgba(255, 153, 51, 0.1)',
      },
      // ========================================
      // ANIMATIONS
      // ========================================
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'fade-in-up': 'fadeInUp 0.4s ease-out',
        'fade-in-down': 'fadeInDown 0.4s ease-out',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'gradient-shift': 'gradientShift 3s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 153, 51, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(255, 153, 51, 0.5)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      // ========================================
      // TRANSITIONS
      // ========================================
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config

