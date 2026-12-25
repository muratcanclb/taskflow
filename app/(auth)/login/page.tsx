
"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-white">

      {/* Left Section */}
      <section className="hidden lg:flex flex-col justify-between bg-[#17172E] p-12 text-white">
        <div className="text-2xl font-bold">
          Task<span className="text-violet-400">Flow</span>
        </div>

        <div className="max-w-lg">
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Organize your work.
            <br />
            Achieve more.
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed">
            Manage your projects, organize tasks and
            keep your team moving forward with TaskFlow.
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
              Welcome back
            </h2>
            <p className="text-gray-500 mt-2">
              Please enter your details to sign in.
            </p>
          </div>

          <form className="space-y-5">

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Email address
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
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-sm text-violet-600 hover:text-violet-700"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 pr-20 outline-none focus:ring-2 focus:ring-violet-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-sm text-gray-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember" className="text-sm text-gray-600">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-lg transition"
            >
              Sign in
            </button>

          </form>

          <div className="relative my-7">
            <div className="border-t border-gray-200" />
            <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-3 text-sm text-gray-400">
              OR
            </span>
          </div>

          <button
            type="button"
            className="w-full border border-gray-200 rounded-lg py-3 font-medium text-gray-700 hover:bg-gray-50 transition"
          >
            Continue with Google
          </button>

          <p className="text-center text-sm text-gray-500 mt-8">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-violet-600 font-semibold hover:underline"
            >
              Sign up
            </Link>
          </p>

        </div>
      </section>
    </main>
  );
}
