"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Check, Eye, EyeOff } from "lucide-react";
export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const t = useTranslations("Login");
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
        </div>

        <p className="text-sm text-gray-500">
          © 2026 TaskFlow. All rights reserved.
        </p>
      </section>

      {/* Right Section */}
      <section className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">

          <div className="lg:hidden text-2xl font-bold mb-12">
            Task<span className="text-violet-600">Flow</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {t(`title`)}
            </h2>
            <p className="text-gray-500 mt-2">
              {t(`helpMessage`)}
            </p>
          </div>

          <form className="space-y-5">

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                {t(`emailAddress`)}
              </label>
              <input
                type="email"
                placeholder="name@example.com"
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  {t(`password`)}
                </label>
                <Link
                  href="/forgot-password"
                  className="text-sm text-violet-600 hover:text-violet-700"
                >
                  {t(`forgotPassword`)}
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder={t("enterPassword")}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 focus:border-purple-500 focus:outline-none"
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

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="peer sr-only"
                />

                <span className="w-5 h-5 rounded-md border-2 border-gray-300
  flex items-center justify-center transition-all
  peer-checked:bg-purple-600
  peer-checked:border-purple-600
  peer-focus-visible:ring-2
  peer-focus-visible:ring-purple-300">

                  <Check
                    size={13}
                    className="text-white opacity-0 peer-checked:opacity-100"
                  />
                </span>

                <span className="text-sm text-gray-600 group-hover:text-purple-500 transition-colors">
                  {t("rememberMe")}
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-lg transition"
            >
              {t(`signIn`)}
            </button>

          </form>

          <div className="relative my-7">
            <div className="border-t border-gray-200" />
            <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-3 text-sm text-gray-400">
              {t(`or`)}
            </span>
          </div>

          <button
            type="button"
            className="w-full border border-gray-200 rounded-lg py-3 font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            {t(`continueWithGoogle`)}
          </button>

          <p className="text-center text-sm text-gray-500 mt-8">
            {t(`dontHaveAccount`)} {" "}
            <Link
              href="/register"
              className="text-violet-600 font-semibold hover:underline"
            >
              {t(`signUp`)}
            </Link>
          </p>

        </div>
      </section>
    </main>
  );
}
