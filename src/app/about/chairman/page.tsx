import MessageSection from '@/components/MessageSection';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const ChairmanPage = () => {

    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'চেয়ারম্যানের বাণী', isActive: true },
  ];
  return (
    <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb Navigation */}
              <Breadcrumb items={breadcrumbItems} />
              <MessageSection title="চেয়ারম্যানের বাণী" />
    </div>
  )
}

export default ChairmanPage