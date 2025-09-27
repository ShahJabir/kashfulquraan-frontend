import CommingSoon from '@/components/CommingSoon'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const ClassRoutinePage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'কিতাব বিভাগ', href: '/division/kitab' },
    { label: 'ক্লাস রুটিন', isActive : true},
  ];
  return (
    <div>
        <Breadcrumb items={breadcrumbItems} />
      <CommingSoon />
    </div>
  )
}

export default ClassRoutinePage