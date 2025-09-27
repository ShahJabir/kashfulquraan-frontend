import CommingSoon from '@/components/CommingSoon'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const CurriculumPage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'কিতাব বিভাগ', href: '/division/kitab' },
    { label: 'আমাদের পাঠ্যক্রম', isActive : true},
  ];
  return (
    <div>
        <Breadcrumb items={breadcrumbItems} />
      <CommingSoon />
    </div>
  )
}

export default CurriculumPage