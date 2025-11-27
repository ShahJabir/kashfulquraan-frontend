import { Breadcrumb } from "@/components/ui/breadcrumb";
import React from "react";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";

const ContactPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "যোগাযোগ", isActive: true },
  ];

  const contactInfo = {
    phones: [
      { icon: Phone, number: "01828394959", label: "Phone" },
      { icon: MessageSquare, number: "01828394959", label: "WhatsApp" },
      { icon: Phone, number: "01828394959", label: "Alternative" },
    ],
    emails: ["Kashful@gmail.com", "Kashful@gmail.com", "Kashful@gmail.com"],
    address:
      "১৪১ গাজী ভবন\nরাজশাহী বিভাগীয়\nস্টেডিয়ামের প্রধান গেটের\nপাশে\n(তেরখাদিয়া, রাজপাড়া,\nরাজশাহী",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-800">
      <div>
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <div className="container mx-auto px-4 py-8">
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-8">
          {/* Phone Numbers Card */}
          <div className="bg-gradient-to-br from-custom-green-light to-custom-green-dark dark:from-custom-green-light dark:to-custom-green-dark rounded-3xl shadow-xl overflow-hidden">
            <div className="p-8">
              <div className="w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-6 text-center">
                Our contact numbers
              </h3>
              <div className="space-y-3">
                {contactInfo.phones.map((phone, index) => (
                  <a
                    key={index}
                    href={`tel:${phone.number}`}
                    aria-label={`Call ${phone.label} at ${phone.number}`}
                    className="flex items-center justify-center gap-3 bg-white dark:bg-white/95 rounded-xl px-4 py-3 hover:bg-white/90 dark:hover:bg-white transition-all group"
                  >
                    <phone.icon className="w-5 h-5 text-gray-700 group-hover:text-emerald-600 transition-colors" />
                    <div className="flex flex-col items-start">
                      <span className="text-gray-800 font-medium">
                        {phone.number}
                      </span>
                      <span className="text-xs text-gray-500">
                        {phone.label}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Emails Card */}
          <div className="bg-gradient-to-br from-custom-green-light to-custom-green-dark dark:from-custom-green-light dark:to-custom-green-dark rounded-3xl shadow-xl overflow-hidden">
            <div className="p-8">
              <div className="w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-6 text-center">
                Our Emails
              </h3>
              <div className="space-y-3">
                {contactInfo.emails.map((email, index) => (
                  <a
                    key={index}
                    href={`mailto:${email}`}
                    className="flex items-center justify-center bg-white dark:bg-white/95 rounded-xl px-4 py-3 hover:bg-white/90 dark:hover:bg-white transition-all"
                  >
                    <span className="text-gray-800 font-medium">{email}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Address Card */}
          <div className="bg-gradient-to-br from-custom-green-light to-custom-green-dark dark:from-custom-green-light dark:to-custom-green-dark rounded-3xl shadow-xl overflow-hidden">
            <div className="p-8">
              <div className="w-16 h-16 flex items-center justify-center mb-6 mx-auto">
                <MapPin className="w-8 h-8 text-white " />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-6 text-center">
                Address
              </h3>
              <div className="bg-white dark:bg-white/95 rounded-xl px-6 py-4">
                <p className="text-gray-800 font-medium leading-relaxed whitespace-pre-line">
                  {contactInfo.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden">
          <div
            className="aspect-video bg-gray-200 dark:bg-gray-800 flex flex-col items-center justify-center"
            role="img"
            aria-label="Interactive map placeholder - coming soon"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m11!1m3!1d235.99650157059295!2d88.58759918215826!3d24.378963972953628!2m2!1f42.57622267924509!2f45!3m2!1i1024!2i768!4f35!3m3!1m2!1s0x39fbef9e1b8edd21%3A0x5bba1c4299603612!2sKashful%20Quran%20Institute%20Rajshahi%20Shahidia%20Girls%20Madrasa!5e1!3m2!1sen!2sbd!4v1760886353022!5m2!1sen!2sbd"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
