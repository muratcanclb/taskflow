
"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Check, Eye, EyeOff } from "lucide-react";
export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const t = useTranslations("Register");
  const tLogin = useTranslations("Login");
  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-white">

      {/* Left Section */}
      <section className="hidden lg:flex flex-col justify-between bg-[#17172E] p-12 text-white">
        <div className="text-2xl font-bold">
          Task<span className="text-violet-400">Flow</span>
        </div>

        <div className="max-w-lg">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            {t(`tagLine1`)}
            <br />
            {t(`tagLine2`)}
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed">
            {t(`description`)}
          </p>

          <div className="mt-10 space-y-5">
            {[
              t(`task1`),
              t(`task2`),
              t(`task3`),
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-violet-500/20 text-violet-400">
                  ✓
                </span>
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-gray-500">
          © 2026 TaskFlow. All rights reserved.
        </p>
      </section>

      {/* Right Section */}
      <section className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">

          <div className="lg:hidden text-2xl font-bold mb-10">
            Task<span className="text-violet-600">Flow</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {t(`title`)}
            </h2>
          </div>

          <form className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                {t(`fullName`)}
              </label>
              <input
                type="text"
                placeholder="John Doe"
                required
                autoComplete="name"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                {tLogin(`emailAddress`)}
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                required
                autoComplete="email"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                {tLogin(`password`)}
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder={t(`createPassword`)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 pr-20 outline-none focus:ring-2 focus:ring-violet-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors"
                  aria-label={showPassword ? t("hide") : t("show")}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                {t(`confirmPassword`)}
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 pr-20 outline-none focus:ring-2 focus:ring-violet-500 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors"
                  aria-label={showPassword ? t("hide") : t("show")}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                required
                className="mt-1 accent-violet-600"
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                {t(`agree`)}{" "}
                <Link href="/terms" className="text-violet-600 hover:underline">
                   {t(`terms`)}
                </Link>{" "}
                 {t(`and`)}{" "}
                <Link href="/privacy" className="text-violet-600 hover:underline">
                   {t(`privacy`)}
                </Link>.
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-lg transition"
            >
              {t(`createAccount`)}
            </button>

          </form>

          <div className="relative my-7">
            <div className="border-t border-gray-200" />
            <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-3 text-sm text-gray-400">
              {tLogin(`or`)}
            </span>
          </div>

          <button
            type="button"
            className="w-full border border-gray-200 rounded-lg py-3 font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            {tLogin(`continueWithGoogle`)}
          </button>

          <p className="text-center text-sm text-gray-500 mt-8">
            {t(`alreadyHaveAccount`)}{" "}
            <Link
              href="/login"
              className="text-violet-600 font-semibold hover:underline"
            >
              {tLogin(`signIn`)}
            </Link>
          </p>

        </div>
      </section>
    </main>
  );
}
