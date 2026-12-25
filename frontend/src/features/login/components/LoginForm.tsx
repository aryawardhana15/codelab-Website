'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff } from 'lucide-react';
import { useLogin } from '../hooks/useLogin';
import { loginFormConfig } from '../data/loginData';

export default function LoginForm() {
    const {
        isLoading,
        showPassword,
        setShowPassword,
        register,
        handleSubmit,
        errors,
        onSubmit,
    } = useLogin();

    return (
        <div className="w-full lg:w-1/2 flex items-center justify-center latar-kotak p-6 sm:p-8">
            <div className="w-full max-w-md">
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
                        {loginFormConfig.title}
                    </h1>
                    <p className="text-gray-600">
                        {loginFormConfig.registerLink.text}{' '}
                        <Link
                            href={loginFormConfig.registerLink.href}
                            className="font-semibold text-black underline underline-offset-4"
                        >
                            {loginFormConfig.registerLink.linkText}
                        </Link>
                    </p>
                </div>

                {/* Login Card */}
                <div>
                    <form
                        className="space-y-6"
                        onSubmit={handleSubmit(onSubmit)}
                    >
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
                                    autoComplete="current-password"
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

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-primary focus:ring-primary border-light-300 rounded"
                                />
                                <label
                                    htmlFor="remember-me"
                                    className="ml-2 block text-sm text-gray-700"
                                >
                                    {loginFormConfig.rememberMeText}
                                </label>
                            </div>

                            <div className="text-sm">
                                <a
                                    href="https://wa.me/6281348774066?text=Halo%20MinCode,%20saya%20lupa%20password%20akun%20Codelab"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium underline underline-offset-4"
                                >
                                    {loginFormConfig.forgotPasswordText}
                                </a>
                            </div>
                        </div>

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
                                    {loginFormConfig.loadingText}
                                </>
                            ) : (
                                <>
                                    {loginFormConfig.submitButtonText}
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
