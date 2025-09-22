"use client";

import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function ContactUs() {
  const contactInfo = {
    phones: ["+8801550-706095", "+8801550-706095", "+8801550-706095"],
    email: "tamirunmillatdz@gmail.com",
    address: {
      line1: "Gazipura, Earshad Nagar, Tongi",
      line2: "Gazipur-1712, Bangladesh",
    },
  };

  const navigationLinks = [
    {
      category: "Home",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Other", href: "/other" },
        { label: "Information", href: "/information" },
        { label: "Legal", href: "/legal" },
      ],
    },
    {
      category: "Home",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Other", href: "/other" },
        { label: "Information", href: "/information" },
        { label: "Legal", href: "/legal" },
      ],
    },
    {
      category: "বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড",
      links: [
        { label: "বাংলাদেশ শিক্ষাবোর্ড", href: "#" },
        { label: "ইসলামী বিশ্ববিদ্যালয়", href: "#" },
        { label: "ইসলামী আরবি বিশ্ববিদ্যালয়", href: "#" },
        { label: "মাদ্রাসা শিক্ষা অধিদপ্তর", href: "#" },
      ],
    },
  ];

  const handleGetDirections = () => {
    const address = encodeURIComponent(
      `${contactInfo.address.line1}, ${contactInfo.address.line2}`
    );
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${address}`,
      "_blank"
    );
  };

  return (
    <footer className="bg-gray-50 py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 font-serif">
          Contact us
        </h3>
        {/* Main Contact Section */}
        <div className="flex justify-between gap-8 mb-12">
          {/* Contact Information */}
          <div className="lg:col-span-1">
            {/* Phone Numbers */}
            <div className="space-y-3 mb-6">
              {contactInfo.phones.map((phone, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <a
                    href={`tel:${phone}`}
                    className="text-gray-700 hover:text-green-600 transition-colors"
                  >
                    {phone}
                  </a>
                </div>
              ))}
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 mb-6">
              <Mail className="w-5 h-5 text-green-600 flex-shrink-0" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-gray-700 hover:text-green-600 transition-colors break-all"
              >
                {contactInfo.email}
              </a>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 mb-6">
              <MapPin className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div className="text-gray-700">
                <p>{contactInfo.address.line1}</p>
                <p>{contactInfo.address.line2}</p>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="flex gap-3 mb-6">
              <a
                href="#"
                className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors"
              >
                <Instagram className="w-5 h-5 text-green-600" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors"
              >
                <Facebook className="w-5 h-5 text-green-600" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors"
              >
                <Twitter className="w-5 h-5 text-green-600" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          {navigationLinks.map((section, sectionIndex) => (
            <div key={sectionIndex} className="lg:col-span-1">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                {section.category}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-600 hover:text-green-600 transition-colors block py-1"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Map Placeholder */}
          <div className="lg:col-span-1">
            <div className="bg-gray-200 rounded-lg h-48 flex items-center justify-center relative overflow-hidden">
              {/* Map Placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-green-200 opacity-50"></div>
              <div className="relative z-10 text-center">
                <MapPin className="w-12 h-12 text-green-600 mx-auto mb-2" />
                <p className="text-gray-600 text-sm mb-3">আমাদের অবস্থান</p>
                <button
                  onClick={handleGetDirections}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 mx-auto"
                >
                  get direction
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-gray-600 text-sm">
                © 2025 কাশফুল কুরআন মাদ্রাসা। সকল অধিকার সংরক্ষিত।
              </p>
            </div>

            {/* Additional Links */}
            <div className="text-center md:text-right">
              <div className="flex flex-wrap justify-center md:justify-end gap-4 text-sm">
                <a
                  href="/privacy"
                  className="text-gray-600 hover:text-green-600 transition-colors"
                >
                  গোপনীয়তা নীতি
                </a>
                <a
                  href="/terms"
                  className="text-gray-600 hover:text-green-600 transition-colors"
                >
                  শর্তাবলী
                </a>
                <a
                  href="/sitemap"
                  className="text-gray-600 hover:text-green-600 transition-colors"
                >
                  সাইট ম্যাপ
                </a>
              </div>
            </div>
          </div>

          {/* Institution Info */}
          <div className="mt-8 p-6 bg-gradient-to-r from-[#d4c4a0] to-[#e0d1b0] rounded-xl">
            <div className="text-center">
              <h4 className="text-xl font-bold text-[#2c1810] mb-2 font-serif">
                তামীর উম্মিল্লাত দারুল উলূম মাদ্রাসা
              </h4>
              <p className="text-[#2c1810] opacity-80 text-sm">
                ইসলামী শিক্ষা ও আধুনিক জ্ঞান-বিজ্ঞানের সমন্বয়ে গড়ে তুলছি আদর্শ
                মুসলিম প্রজন্ম
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
