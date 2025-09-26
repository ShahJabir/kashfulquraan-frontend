import Committee from '@/components/Committee'
import MessageSection from '@/components/MessageSection'
import React from 'react'

const MissionPage = () => {
  return (
    <div>
        <div className="text-center mb-12">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#8b6914] to-[#d4af37] bg-clip-text text-transparent">
              লক্ষ্য ও উদ্দেশ্য
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full mx-auto w-20"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
            আমাদের অভিজ্ঞ ও দক্ষ শিক্ষকমন্ডলীর সাথে পরিচিত হন
          </p>
        </div>
        <MessageSection />
        <Committee />
    </div>  
    )
}

export default MissionPage