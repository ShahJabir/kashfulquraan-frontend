import React from 'react'
import { InteractiveCardWrapper } from './InteractiveCardWrapper'
import { Mail, MapPin, Phone } from 'lucide-react'

export const ContactCard = () => {
  return (
        <section className="mb-12">
          <InteractiveCardWrapper>
            <div className="bg-white/70 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
              {/* <h2 className="text-3xl font-bold text-green-500 text-center mb-8">
                যোগাযোগের তথ্য
              </h2> */}
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto">
                    <Phone className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      ফোন
                    </h3>
                    <p className="text-slate-600">+8801755-774849</p>
                    <p className="text-slate-600">+8801712-502223</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
                    <Mail className="w-8 h-8 text-green-600 " />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      ইমেইল
                    </h3>
                    <p className="text-slate-600">
                      admin@kashfulquraan.com
                    </p>
                    <p className="text-slate-600">kashfulquraanofficial@gmail.com</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mx-auto">
                    <MapPin className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                      ঠিকানা
                    </h3>
                    <p className="text-slate-600">১৪১ গাজী ভবন, রাজশাহী বিভাগীয় স্টেডিয়াম এর প্রধান গেট সংলগ্ন</p>
                    <p className="text-slate-600">তেরখাদিয়া, রাজপাড়া, জিপিও, রাজশাহী</p>
                    <p className="text-slate-600">(বর্ণালী মোড় থেকে পশ্চিমে বন্ধগেট হয়ে উত্তরে স্টেডিয়াম মোড়)</p>
                  </div>
                </div>
              </div>
            </div>
          </InteractiveCardWrapper>
        </section>
  )
}
