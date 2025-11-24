"use client";

import { Phone, Mail, MapPin, ExternalLink, Youtube } from "lucide-react";
import { Instagram, Facebook } from "lucide-react";

export default function ContactUs() {
  const contactInfo = {
    phones: [
      "+8801755-774849",
      "+8801712-502223",
      "+8801333-383036",
      "+8801778-004290",
    ],
    email: "kashfulquraanofficial@gmail.com",
    address: {
      line1: "১৪১ গাজী ভবন, রাজশাহী বিভাগীয় স্টেডিয়াম এর প্রধান গেট সংলগ্ন,",
      line2: "তেরখাদিয়া, রাজপাড়া, জিপিও, রাজশাহী",
    },
  };

  const navigationLinks = [
    {
      category: "গুরুত্বপূর্ণ লিংক",
      links: [
        { label: "হোম", href: "/" },
        { label: "সম্পর্ক", href: "/about/overview" },
        { label: "ভর্তি", href: "/admission" },
        { label: "ফী", href: "/fees" },
        { label: "মিডিয়া", href: "/media" },
      ],
    },
    {
      category: "গুরুত্বপূর্ণ সরকারী লিংক",
      links: [
        { label: "শিক্ষামন্ত্রনালয়", href: "https://moedu.gov.bd/" },
        { label: "মাদ্রাসা শিক্ষা অধিদপ্তর", href: "https://dme.gov.bd/" },
        {
          label: "ইসলামিক ফাউন্ডেশন",
          href: "https://islamicfoundation.gov.bd/",
        },
        {
          label: "হুফফাজুল কুরআন ফাউন্ডেশন",
          href: "https://huffazulquran.org/",
        },
        {
          label: "নূরানী তা'লীমূল কুরআন বোর্ড",
          href: "https://www.nooraniboardctg.com/",
        },
      ],
    },
  ];

  const handleGetDirections = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const address = encodeURIComponent(
      `${contactInfo.address.line1}, ${contactInfo.address.line2}`
    );
    window.open(`https://maps.app.goo.gl/km65ZJ2XR9Yf5NpGA`, "_blank");
  };

  return (
    <footer className="py-10 px-5 md:px-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 text-center md:text-left font-serif">
          যোগাযোগ করুন
        </h3>

        {/* Main Contact Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Contact Information */}
          <div>
            {/* <h4 className="text-lg font-semibold text-gray-900 mb-4 font-serif">
              যোগাযোগের তথ্য
            </h4> */}
            {/* Phones */}
            <div className="space-y-3 mb-6">
              {contactInfo.phones.map((phone, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-custom-green-dark dark:text-custom-green-light flex-shrink-0" />
                  <a
                    href={`tel:${phone}`}
                    className="text-gray-700 dark:text-gray-300 hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
                  >
                    {phone}
                  </a>
                </div>
              ))}
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 mb-6">
              <Mail className="w-5 h-5 text-custom-green-dark dark:text-custom-green-light flex-shrink-0" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-gray-700 dark:text-gray-300 hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors break-all"
              >
                {contactInfo.email}
              </a>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 mb-6">
              <MapPin className="w-5 h-5 text-custom-green-dark dark:text-custom-green-light flex-shrink-0 mt-1" />
              <div className="text-gray-700 dark:text-gray-300 text-sm md:text-base">
                <p>{contactInfo.address.line1}</p>
                <p>{contactInfo.address.line2}</p>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-3 flex-wrap">
              {[
                {
                  Icon: Facebook,
                  href: "https://www.facebook.com/kashfulquraanofficial",
                  color: "text-green-600 dark:text-green-400",
                  bg: "bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-900/50",
                },
                {
                  Icon: Instagram,
                  href: "https://www.instagram.com/kashfulquraanofficial/",
                  color: "text-green-600 dark:text-green-400",
                  bg: "bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-900/50",
                },
                {
                  Icon: Youtube,
                  href: "https://www.youtube.com/@kashfulquraan",
                  color: "text-green-600 dark:text-green-400",
                  bg: "bg-green-100 hover:bg-green-200 dark:bg-green-900/30 dark:hover:bg-green-900/50",
                },
              ].map(({ Icon, href, color, bg }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 ${bg} rounded-full flex items-center justify-center transition-colors`}
                >
                  <Icon className={`w-5 h-5 ${color}`} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          {navigationLinks.map((section, i) => (
            <div key={i}>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 font-serif text-center sm:text-center">
                {section.category}
              </h4>
              <ul className="space-y-2 text-center sm:text-center">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      className="text-gray-600 dark:text-gray-400 hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors block py-1"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Map Section */}
          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 font-serif text-center">
              অবস্থান
            </h4>
            <div className="bg-gray-200 dark:bg-gray-800 rounded-lg h-56 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-custom-green-light to-custom-green-dark dark:from-custom-green-dark/30 dark:to-custom-green-light/30 opacity-50"></div>
              <div className="relative z-10 text-center">
                <MapPin className="w-10 h-10 text-custom-green-dark dark:text-custom-green-light mx-auto mb-2" />
                <div className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m17!1m11!1m3!1d235.99650157059295!2d88.58759918215826!3d24.378963972953628!2m2!1f42.57622267924509!2f45!3m2!1i1024!2i768!4f35!3m3!1m2!1s0x39fbef9e1b8edd21%3A0x5bba1c4299603612!2sKashful%20Quran%20Institute%20Rajshahi%20Shahidia%20Girls%20Madrasa!5e1!3m2!1sen!2sbd!4v1760886353022!5m2!1sen!2sbd"
                    width="300"
                    height="450"
                    className="border:0;"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
            <button
              onClick={handleGetDirections}
              className="bg-custom-green-dark hover:bg-custom-green-light dark:bg-custom-green-light dark:hover:bg-custom-green-dark text-white px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 mx-auto"
            >
              Get Directions
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between text-center gap-4">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            © 2025 কাশফুল কুরআন শহীদিয়া বালিকা মাদরাসা এর সকল অধিকার সংরক্ষিত।
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a
              href="/privacy"
              className="text-gray-600 dark:text-gray-400 hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
            >
              গোপনীয়তা নীতি
            </a>
            <a
              href="/terms"
              className="text-gray-600 dark:text-gray-400 hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
            >
              শর্তাবলী
            </a>
            <a
              href="/sitemap"
              className="text-gray-600 dark:text-gray-400 hover:text-custom-green-light dark:hover:text-custom-green-light transition-colors"
            >
              সাইট ম্যাপ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
