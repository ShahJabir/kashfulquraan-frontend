import CommingSoon from '@/components/CommingSoon'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const ClassTeachersPage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'কিতাব বিভাগ', href: '/division/kitab' },
    { label: 'শ্রেণী শিক্ষকের তালিকা', isActive : true},
  ];
  return (
    <div>
        <Breadcrumb items={breadcrumbItems} />
      <CommingSoon />
    </div>
  )
}

export default ClassTeachersPage