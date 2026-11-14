"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Menu, X, Sun, Moon } from "lucide-react";
import Logo from "./Logo";

const subscribeToTheme = (onStoreChange: () => void) => {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => observer.disconnect();
};

const getIsDark = () =>
  typeof document !== "undefined" &&
  document.documentElement.classList.contains("dark");

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = React.useSyncExternalStore(
    subscribeToTheme,
    getIsDark,
    () => false
  );

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (error) {
      console.error("Could not read the saved theme preference.", error);
    }

    const prefersDark =
      window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
    document.documentElement.classList.toggle(
      "dark",
      saved === "dark" || (saved !== "light" && prefersDark)
    );
  }, []);

  const toggleTheme = () => {
    const nowDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nowDark);

    try {
      localStorage.setItem("theme", nowDark ? "dark" : "light");
    } catch (error) {
      console.error("Could not save the theme preference.", error);
    }
  };

  return (
    <div className="mx-auto w-full max-w-full bg-gray-100 dark:bg-gray-900">
      {/* Top Section */}
      <div className="px-4 py-4 md:py-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Logo />
            </Link>
          </div>

          {/* Center - Title */}
          <div className="text-center flex-1">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-custom-green-dark dark:text-custom-green-light">
              কাশফুল কুরআন
              <br />
              শহীদিয়া বালিকা মাদরাসা
            </h1>
          </div>

          {/* Right - Buttons */}
          <div className="flex flex-col items-center gap-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label="Toggle dark mode"
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors"
              >
                {isDark ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>

              <Link
                href="/admissionform"
                className="bg-custom-green-dark text-white hover:bg-custom-green-light px-3 py-2 rounded-full text-sm md:text-base flex items-center"
              >
                এডমিশন
                <span className="bg-white rounded-full p-1 ml-2">
                  <ArrowUpRight className="h-3 w-3 md:h-4 md:w-4 text-custom-green-dark" />
                </span>
              </Link>
            </div>
            {/* <Link
              href="/login"
              className="text-gray-700 hover:text-green-700 text-sm md:text-base"
            >
              লগইন
            </Link> */}
          </div>
        </div>
      </div>

      {/* Nav Links Section */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4">
          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex justify-between items-center py-3">
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              মেনু
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-200"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex gap-6 lg:gap-8 text-base lg:text-lg font-semibold text-gray-700 dark:text-gray-200 justify-center py-4">
            <Link
              href="/"
              className="hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
            >
              হোম
            </Link>

            {/* পরিচিতি Dropdown */}
            <div className="relative group">
              <Link
                href="/about/overview"
                className="hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
              >
                পরিচিতি
              </Link>
              <div className="absolute left-0 top-full w-56 bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded-md z-50 hidden group-hover:block">
                <ul className="flex flex-col text-sm">
                  <li>
                    <Link
                      href="/about/overview"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      এক নজরে মাদরাসা
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/chairman"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      চেয়ারম্যানের বাণী
                    </Link>
                  </li>
                  {/* <li>
                    <Link
                      href="/about/mission"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      লক্ষ্য ও উদ্দেশ্য
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      href="/about/features"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      বৈশিষ্ট্য
                    </Link>
                  </li>
                  {/* <li>
                    <Link
                      href="/about/plan"
                      className="block px-4 py-2 hover:bg-green-100"
                    >
                      প্রতিষ্ঠার পরিকল্পনা
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      href="/about/committee"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      কমিটির তথ্য
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/teachers"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      শিক্ষক মন্ডলীর তথ্য
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about/staff"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      কর্মকর্তা কর্মচারী
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* বিভাগ Dropdown */}
            <div className="relative group">
              <Link
                href="/division"
                className="hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
              >
                বিভাগ
              </Link>
              <div className="absolute left-0 top-full w-56 bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded-md z-50 hidden group-hover:block">
                <ul className="flex flex-col text-sm">
                  <li className="relative group/hifz">
                    <Link
                      href="/division/hifz"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      হিফয বিভাগ
                      <ArrowRight className="w-4 h-4 inline-block float-right mt-1" />
                    </Link>
                    <div className="absolute left-full top-0 w-56 bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded-md z-50 hidden group-hover/hifz:block">
                      <ul className="flex flex-col text-sm">
                        <li>
                          <Link
                            href="/division/hifz/nurani"
                            className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                          >
                            নূরাণী মক্তব বিভাগ
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/hifz/nazrana"
                            className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                          >
                            নাজরানা বিভাগ
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/hifz/shunani"
                            className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                          >
                            শুনানি বিভাগ
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>

                  <li className="relative group/kitab">
                    <Link
                      href="/division/kitab"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      কিতাব বিভাগ
                      <ArrowRight className="w-4 h-4 inline-block float-right mt-1" />
                    </Link>
                    <div className="absolute left-full top-0 w-56 bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded-md z-50 hidden group-hover/kitab:block">
                      <ul className="flex flex-col text-sm">
                        <li>
                          <Link
                            href="/division/kitab/rules"
                            className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                          >
                            নিয়মাবলী
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/kitab/class-teachers"
                            className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                          >
                            শ্রেণী শিক্ষকের তালিকা
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/kitab/classification"
                            className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                          >
                            শ্রেণীবিন্যাস ও তথ্য
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/division/kitab/exams"
                            className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                          >
                            পরিক্ষা
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* ভর্তি Dropdown */}
            <div className="relative group">
              <Link
                href="/admission"
                className="hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
              >
                ভর্তি
              </Link>
              <div className="absolute left-0 top-full w-56 bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded-md z-50 hidden group-hover:block">
                <ul className="flex flex-col text-sm">
                  <li>
                    <Link
                      href="/admission/rules"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      ভর্তি সংক্রান্ত নিয়মাবলী
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/admission/cancel"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      ভর্তি বাতিল
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <Link
              href="/fees"
              className="hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
            >
              মাদরাসার ফী
            </Link>

            {/* আবাসন Dropdown */}
            <div className="relative group">
              <Link
                href="/address"
                className="hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
              >
                আবাসন
              </Link>
              <div className="absolute left-0 top-full w-56 bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 rounded-md z-50 hidden group-hover:block">
                <ul className="flex flex-col text-sm">
                  <li>
                    <Link
                      href="/address/residential"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      আবাসিক
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/address/non-residential"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      অনাবাসিক
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/address/daycare"
                      className="block px-4 py-2 hover:bg-green-100 dark:hover:bg-green-900/30 text-gray-700 dark:text-gray-200"
                    >
                      ডে-কেয়ার
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <Link
              href="/media"
              className="hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
            >
              মিডিয়া
            </Link>
            <Link
              href="/contact"
              className="hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
            >
              যোগাযোগ
            </Link>
            <Link
              href="/login"
              className="bg-custom-green-dark text-white hover:bg-custom-green-light px-2 py-1 rounded-full text-sm md:text-base flex items-center"
            >
              লগইন
              <span className="bg-white rounded-full p-1 ml-2">
                <ArrowUpRight className="h-3 w-3 md:h-4 md:w-4 text-custom-green-dark" />
              </span>
            </Link>
          </div>

          {/* Mobile Nav Links */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col gap-2 text-base font-semibold text-gray-700 dark:text-gray-200">
                <Link
                  href="/"
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  হোম
                </Link>

                <details className="group">
                  <summary className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer list-none">
                    পরিচিতি
                  </summary>
                  <div className="ml-4 mt-1 flex flex-col gap-1 text-sm">
                    <Link
                      href="/about/overview"
                      className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                    >
                      এক নজরে মাদরাসা
                    </Link>
                    <Link
                      href="/about/chairman"
                      className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                    >
                      চেয়ারম্যানের বাণী
                    </Link>
                    {/* <Link
                      href="/about/mission"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      লক্ষ্য ও উদ্দেশ্য
                    </Link> */}
                    <Link
                      href="/about/features"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      বৈশিষ্ট্য
                    </Link>
                    {/* <Link
                      href="/about/plan"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      প্রতিষ্ঠার পরিকল্পনা
                    </Link> */}
                    <Link
                      href="/about/committee"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      কমিটির তথ্য
                    </Link>
                    <Link
                      href="/about/teachers"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      শিক্ষক মন্ডলীর তথ্য
                    </Link>
                    <Link
                      href="/about/staff"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      কর্মকর্তা কর্মচারী
                    </Link>
                  </div>
                </details>

                <details className="group">
                  <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                    বিভাগ
                  </summary>
                  <div className="ml-4 mt-1 flex flex-col gap-1 text-sm">
                    <details className="group/hifz">
                      <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                        হিফয বিভাগ
                      </summary>
                      <div className="ml-4 mt-1 flex flex-col gap-1">
                        <Link
                          href="/division/hifz/nurani"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          নূরাণী মক্তব বিভাগ
                        </Link>
                        <Link
                          href="/division/hifz/nazrana"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          নাজরানা বিভাগ
                        </Link>
                        <Link
                          href="/division/hifz/shunani"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          শুনানি বিভাগ
                        </Link>
                      </div>
                    </details>

                    <details className="group/kitab">
                      <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                        কিতাব বিভাগ
                      </summary>
                      <div className="ml-4 mt-1 flex flex-col gap-1">
                        <Link
                          href="/division/kitab/rules"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          নিয়মাবলী
                        </Link>
                        <Link
                          href="/division/kitab/class-teachers"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          শ্রেণী শিক্ষকের তালিকা
                        </Link>
                        <Link
                          href="/division/kitab/classification"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          শ্রেণীবিন্যাস ও তথ্য
                        </Link>
                        <Link
                          href="/division/kitab/exams"
                          className="px-4 py-2 hover:bg-gray-100 rounded"
                        >
                          পরিক্ষা
                        </Link>
                      </div>
                    </details>
                  </div>
                </details>

                <details className="group">
                  <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                    ভর্তি
                  </summary>
                  <div className="ml-4 mt-1 flex flex-col gap-1 text-sm">
                    <Link
                      href="/admission/rules"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      ভর্তি সংক্রান্ত নিয়মাবলী
                    </Link>
                    <Link
                      href="/admission/cancel"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      ভর্তি বাতিল
                    </Link>
                  </div>
                </details>

                <Link
                  href="/fees"
                  className="px-4 py-2 hover:bg-gray-100 rounded"
                >
                  মাদরাসার ফী
                </Link>

                <details className="group">
                  <summary className="px-4 py-2 hover:bg-gray-100 rounded cursor-pointer list-none">
                    আবাসন
                  </summary>
                  <div className="ml-4 mt-1 flex flex-col gap-1 text-sm">
                    <Link
                      href="/address/residential"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      আবাসিক
                    </Link>
                    <Link
                      href="/address/non-residential"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      অনাবাসিক
                    </Link>
                    <Link
                      href="/address/daycare"
                      className="px-4 py-2 hover:bg-gray-100 rounded"
                    >
                      ডে-কেয়ার
                    </Link>
                  </div>
                </details>

                <Link
                  href="/media"
                  className="px-4 py-2 hover:bg-gray-100 rounded"
                >
                  মিডিয়া
                </Link>
                <Link
                  href="/contact"
                  className="px-4 py-2 hover:bg-gray-100 rounded"
                >
                  যোগাযোগ
                </Link>
                <Link
                  href="/login"
                  className="bg-custom-green-dark text-white hover:bg-custom-green-light px-2 py-1 rounded-full text-sm md:text-base flex items-center"
                >
                  লগইন
                  <span className="bg-white rounded-full p-1 ml-2">
                    <ArrowUpRight className="h-4 w-4 md:h-4 md:w-4 text-custom-green-dark" />
                  </span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
