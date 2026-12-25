'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff, Code, ChevronDown, Award } from 'lucide-react';
import { useRegister } from '../hooks/useRegister';
import {
    registerFormConfig,
    roleOptions,
    mentorFieldsConfig,
} from '../data/registerData';

export default function RegisterForm() {
    const {
        isLoading,
        role,
        setRole,
        showPassword,
        setShowPassword,
        showConfirmPassword,
        setShowConfirmPassword,
        showMentorFields,
        setShowMentorFields,
        register,
        handleSubmit,
        errors,
        onSubmit,
    } = useRegister();

    return (
        <div className="w-full lg:w-1/2 flex items-center justify-center latar-kotak p-6 sm:p-8 overflow-y-auto">
            <div className="w-full max-w-lg py-8">
                {/* Mobile Logo */}
                <div className="lg:hidden flex justify-center mb-8">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="relative w-12 h-12">
                            <Image
                                src="/codelab-icon-transparent.png"
                                alt="Codelab Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <span className="text-2xl font-bold text-gray-900">
                            Codelab
                        </span>
                    </Link>
                </div>

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        {registerFormConfig.title}
                    </h1>
                    <p className="text-gray-600">
                        {registerFormConfig.loginLink.text}{' '}
                        <Link
                            href={registerFormConfig.loginLink.href}
                            className="font-semibold text-black underline underline-offset-4"
                        >
                            {registerFormConfig.loginLink.linkText}
                        </Link>
                    </p>
                </div>

                {/* Register Card */}
                <div>
                    <form
                        className="space-y-5"
                        onSubmit={handleSubmit(onSubmit)}
                    >
                        {/* Role Selection - Dropdown */}
                        <div>
                            <label className="input-label flex items-center gap-2">
                                Tipe Akun
                            </label>
                            <select
                                value={role}
                                onChange={(e) =>
                                    setRole(
                                        e.target.value as 'pelajar' | 'mentor',
                                    )
                                }
                                className="select"
                            >
                                {roleOptions.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Name */}
                        <div>
                            <label className="input-label flex items-center gap-2">
                                Nama Lengkap
                            </label>
                            <input
                                {...register('name')}
                                type="text"
                                autoComplete="name"
                                className={`input ${errors.name ? 'input-error' : ''}`}
                                placeholder="John Doe"
                            />
                            {errors.name && (
                                <p className="input-error-text">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="input-label flex items-center gap-2">
                                Email
                            </label>
                            <input
                                {...register('email')}
                                type="email"
                                autoComplete="email"
                                className={`input ${errors.email ? 'input-error' : ''}`}
                                placeholder="nama@email.com"
                            />
                            {errors.email && (
                                <p className="input-error-text">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="input-label flex items-center gap-2">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    {...register('password')}
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="new-password"
                                    className={`input pr-12 ${errors.password ? 'input-error' : ''}`}
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="input-error-text">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="input-label flex items-center gap-2">
                                Konfirmasi Password
                            </label>
                            <div className="relative">
                                <input
                                    {...register('confirmPassword')}
                                    type={
                                        showConfirmPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    autoComplete="new-password"
                                    className={`input pr-12 ${errors.confirmPassword ? 'input-error' : ''}`}
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword,
                                        )
                                    }
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="input-error-text">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        {/* Mentor Fields - Collapsible */}
                        {role === 'mentor' && (
                            <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowMentorFields(!showMentorFields)
                                    }
                                    className="w-full flex items-center justify-between text-left"
                                >
                                    <div className="flex items-center gap-2">
                                        <Award className="w-5 h-5 text-primary" />
                                        <span className="font-semibold text-gray-900">
                                            {mentorFieldsConfig.title}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {mentorFieldsConfig.optional}
                                        </span>
                                    </div>
                                    <ChevronDown
                                        className={`w-5 h-5 text-gray-500 transition-transform ${showMentorFields ? 'rotate-180' : ''}`}
                                    />
                                </button>

                                {showMentorFields && (
                                    <div className="mt-4 space-y-4">
                                        <div>
                                            <label className="input-label flex items-center gap-2">
                                                {
                                                    mentorFieldsConfig.fields
                                                        .cv_url.label
                                                }
                                            </label>
                                            <input
                                                {...register('cv_url')}
                                                type="url"
                                                className="input"
                                                placeholder={
                                                    mentorFieldsConfig.fields
                                                        .cv_url.placeholder
                                                }
                                            />
                                            <p className="input-helper">
                                                {
                                                    mentorFieldsConfig.fields
                                                        .cv_url.helper
                                                }
                                            </p>
                                        </div>

                                        <div>
                                            <label className="input-label flex items-center gap-2">
                                                <Code className="w-4 h-4 text-primary" />
                                                {
                                                    mentorFieldsConfig.fields
                                                        .expertise.label
                                                }
                                            </label>
                                            <input
                                                {...register('expertise')}
                                                type="text"
                                                className="input"
                                                placeholder={
                                                    mentorFieldsConfig.fields
                                                        .expertise.placeholder
                                                }
                                            />
                                            <p className="input-helper">
                                                {
                                                    mentorFieldsConfig.fields
                                                        .expertise.helper
                                                }
                                            </p>
                                        </div>

                                        <div>
                                            <label className="input-label flex items-center gap-2">
                                                {
                                                    mentorFieldsConfig.fields
                                                        .experience.label
                                                }
                                            </label>
                                            <textarea
                                                {...register('experience')}
                                                rows={3}
                                                className="input min-h-[80px]"
                                                placeholder={
                                                    mentorFieldsConfig.fields
                                                        .experience.placeholder
                                                }
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="tombol w-full bg-[#1FA971] py-4 text-lg text-white disabled:opacity-60"
                        >
                            {isLoading ? (
                                <>
                                    <svg
                                        className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        ></circle>
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                        ></path>
                                    </svg>
                                    {registerFormConfig.loadingText}
                                </>
                            ) : (
                                <>
                                    {registerFormConfig.submitButtonText}
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
