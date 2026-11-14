"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, User, Lock, ArrowRight } from "lucide-react";
import { InteractiveCardWrapper } from "@/components/cards/InteractiveCardWrapper";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(244, 208, 63, 0.1) 0%, transparent 50%)
            `,
          }}
        />
      </div>

      {/* Islamic Pattern SVG Background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="islamic-pattern"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="20" cy="20" r="2" fill="#d4af37" opacity="0.3" />
              <path
                d="M20,10 L30,20 L20,30 L10,20 Z"
                fill="none"
                stroke="#d4af37"
                strokeWidth="0.5"
                opacity="0.2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-block">
              <h1 className="text-4xl font-bold mb-2 font-serif bg-gradient-to-r from-[#056608] to-[#52C755] bg-clip-text text-transparent">
                Kashful Quraan
              </h1>
              <div className="h-1 bg-gradient-to-r from-[#056608] to-[#52C755] rounded-full mx-auto w-20"></div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg">
              স্বাগতম | Welcome Back
            </p>
          </div>

          {/* Login Card */}
          <InteractiveCardWrapper>
            <div className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  লগইন করুন
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  আপনার অ্যাকাউন্টে প্রবেশ করুন
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email/Username Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    ইমেইল বা ব্যবহারকারীর নাম
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400 group-hover:text-[#52C755] transition-colors duration-200" />
                    </div>
                    <input
                      type="text"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#52C755] focus:border-[#52C755] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm dark:text-gray-200"
                      placeholder="আপনার ইমেইল লিখুন"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    পাসওয়ার্ড
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400 group-hover:text-[#52C755] transition-colors duration-200" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-10 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#52C755] focus:border-[#52C755] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm dark:text-gray-200"
                      placeholder="আপনার পাসওয়ার্ড লিখুন"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-[#52C755] transition-colors duration-200"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="rememberMe"
                      name="rememberMe"
                      type="checkbox"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-[#52C755] focus:ring-[#d4af37] border-gray-300 rounded"
                    />
                    <label
                      htmlFor="rememberMe"
                      className="ml-2 block text-sm text-gray-700 dark:text-gray-300"
                    >
                      মনে রাখুন
                    </label>
                  </div>
                  <Link
                    href="/contact"
                    className="text-sm text-[#52C755] hover:text-[#056608] transition-colors duration-200"
                  >
                    পাসওয়ার্ড ভুলে গেছেন? যোগাযোগ করুন
                  </Link>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#056608] to-[#52C755] text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  লগইন করুন
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                </button>

                {/* Divider */}
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                      অথবা
                    </span>
                  </div>
                </div>

                {/* Register Link */}
                <div className="text-center">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    নতুন অ্যাকাউন্ট তৈরি করতে চান?{" "}
                    <Link
                      href="/signup"
                      className="font-medium text-[#52C755] hover:text-[#056608] transition-colors duration-200"
                    >
                      নিবন্ধন করুন
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </InteractiveCardWrapper>

          {/* Back to Home */}
          <div className="text-center mt-8">
            <Link
              href="/"
              className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-[#056608] dark:hover:text-green-400 transition-colors duration-200"
            >
              ← মূল পাতায় ফিরে যান
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
