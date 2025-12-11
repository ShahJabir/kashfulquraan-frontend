"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  Phone,
  Calendar,
  MapPin,
  ArrowRight,
  Check,
} from "lucide-react";
import { InteractiveCardWrapper } from "@/components/cards/InteractiveCardWrapper";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    address: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
    subscribeNewsletter: false,
  });

  const [passwordStrength, setPasswordStrength] = useState(0);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Password strength calculation
    if (name === "password") {
      let strength = 0;
      if (value.length >= 8) strength++;
      if (/[A-Z]/.test(value)) strength++;
      if (/[a-z]/.test(value)) strength++;
      if (/[0-9]/.test(value)) strength++;
      if (/[^A-Za-z0-9]/.test(value)) strength++;
      setPasswordStrength(strength);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("পাসওয়ার্ড মিলছে না!");
      return;
    }
    if (!formData.agreeToTerms) {
      alert("অনুগ্রহ করে শর্তাবলী গ্রহণ করুন।");
      return;
    }
    // Handle signup logic here
    console.log("Signup attempt:", formData);
  };

  const getPasswordStrengthText = () => {
    switch (passwordStrength) {
      case 0:
      case 1:
        return { text: "দুর্বল", color: "text-red-500" };
      case 2:
        return { text: "মাঝারি", color: "text-orange-500" };
      case 3:
        return { text: "ভালো", color: "text-yellow-500" };
      case 4:
      case 5:
        return { text: "শক্তিশালী", color: "text-green-500" };
      default:
        return { text: "", color: "" };
    }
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

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4 py-12">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-block">
              <h1 className="text-4xl font-bold mb-2 font-serif bg-gradient-to-r from-[#056608] to-[#52C755] bg-clip-text text-transparent">
                Kashful Quraan
              </h1>
              <div className="h-1 bg-gradient-to-r from-[#056608] to-[#52C755] rounded-full mx-auto w-20"></div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg">
              নতুন অ্যাকাউন্ট তৈরি করুন
            </p>
          </div>

          {/* Signup Card */}
          <InteractiveCardWrapper>
            <div className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  নিবন্ধন করুন
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  আমাদের সাথে যুক্ত হয়ে শিক্ষার যাত্রা শুরু করুন
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    পূর্ণ নাম *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                    </div>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#49d437] focus:border-[#37d437] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm dark:text-gray-200"
                      placeholder="আপনার পূর্ণ নাম লিখুন"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    ইমেইল ঠিকানা *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#52C755] focus:border-[#52C755] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm dark:text-gray-200"
                      placeholder="আপনার ইমেইল ঠিকানা লিখুন"
                      required
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    মোবাইল নম্বর
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#52C755] focus:border-[#52C755] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm dark:text-gray-200"
                      placeholder="+880 1234567890"
                    />
                  </div>
                </div>

                {/* Date of Birth */}
                <div>
                  <label
                    htmlFor="dateOfBirth"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    জন্ম তারিখ
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="date"
                      id="dateOfBirth"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#52C755] focus:border-[#52C755] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm dark:text-gray-200"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    ঠিকানা
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none">
                      <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                    </div>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#52C755] focus:border-[#52C755] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm resize-none dark:text-gray-200"
                      placeholder="আপনার বর্তমান ঠিকানা লিখুন"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    পাসওয়ার্ড *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-10 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#52C755] focus:border-[#52C755] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm dark:text-gray-200"
                      placeholder="শক্তিশালী পাসওয়ার্ড তৈরি করুন"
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
                  {formData.password && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500 dark:text-gray-400">
                          পাসওয়ার্ড শক্তি:
                        </span>
                        <span className={getPasswordStrengthText().color}>
                          {getPasswordStrengthText().text}
                        </span>
                      </div>
                      <div className="mt-1 h-2 bg-gray-200 rounded-full">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            passwordStrength <= 1
                              ? "bg-red-500"
                              : passwordStrength === 2
                              ? "bg-orange-500"
                              : passwordStrength === 3
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          }`}
                          style={{ width: `${(passwordStrength / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    পাসওয়ার্ড নিশ্চিত করুন *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-10 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#52C755] focus:border-[#52C755] transition-colors duration-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm dark:text-gray-200"
                      placeholder="পাসওয়ার্ড আবার লিখুন"
                      required
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-[#d4af37] transition-colors duration-200"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {formData.confirmPassword &&
                    formData.password !== formData.confirmPassword && (
                      <p className="mt-1 text-sm text-red-500">
                        পাসওয়ার্ড মিলছে না
                      </p>
                    )}
                  {formData.confirmPassword &&
                    formData.password === formData.confirmPassword && (
                      <p className="mt-1 text-sm text-green-500 flex items-center">
                        <Check className="h-4 w-4 mr-1" /> পাসওয়ার্ড মিলেছে
                      </p>
                    )}
                </div>

                {/* Terms and Newsletter */}
                <div className="space-y-3">
                  <div className="flex items-start">
                    <input
                      id="agreeToTerms"
                      name="agreeToTerms"
                      type="checkbox"
                      checked={formData.agreeToTerms}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-[#52C755] focus:ring-[#52C755] border-gray-300 rounded mt-1"
                      required
                    />
                    <label
                      htmlFor="agreeToTerms"
                      className="ml-2 block text-sm text-gray-700 dark:text-gray-300"
                    >
                      আমি{" "}
                      <Link
                        href="/terms"
                        className="text-[#52C755] hover:text-[#188b14] transition-colors duration-200"
                      >
                        শর্তাবলী
                      </Link>{" "}
                      এবং{" "}
                      <Link
                        href="/privacy"
                        className="text-[#52C755] hover:text-[#188b14] transition-colors duration-200"
                      >
                        গোপনীয়তা নীতি
                      </Link>{" "}
                      সম্মত আছি *
                    </label>
                  </div>
                  <div className="flex items-start">
                    <input
                      id="subscribeNewsletter"
                      name="subscribeNewsletter"
                      type="checkbox"
                      checked={formData.subscribeNewsletter}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-[#188b14] focus:ring-[#188b14] border-gray-300 rounded mt-1"
                    />
                    <label
                      htmlFor="subscribeNewsletter"
                      className="ml-2 block text-sm text-gray-700 dark:text-gray-300"
                    >
                      শিক্ষামূলক সংবাদ ও আপডেট পেতে চাই
                    </label>
                  </div>
                </div>

                {/* Signup Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#056608] to-[#52C755] text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  নিবন্ধন সম্পন্ন করুন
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

                {/* Login Link */}
                <div className="text-center">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
                    <Link
                      href="/login"
                      className="font-medium text-[#52C755] hover:text-[#188b14] transition-colors duration-200"
                    >
                      লগইন করুন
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
              className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-[#52C755] dark:hover:text-green-400 transition-colors duration-200"
            >
              ← মূল পাতায় ফিরে যান
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
