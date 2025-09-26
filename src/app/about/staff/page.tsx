import Committee from '@/components/Committee'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const StaffPage
 = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'কর্মকর্তা কর্মচারী', isActive: true },
  ];
  return (
    <div>
        <Breadcrumb items={breadcrumbItems} />
        <div className="text-center mb-6">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#8b6914] to-[#d4af37] bg-clip-text text-transparent">
              কর্মকর্তা কর্মচারী
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full mx-auto w-20"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
            আমাদের অভিজ্ঞ ও দক্ষ কর্মকর্তাদের সাথে পরিচিত হন
          </p>
        </div>
        <Committee />

    </div>
  )
}

export default StaffPage
