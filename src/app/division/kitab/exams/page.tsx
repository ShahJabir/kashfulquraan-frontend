import CommingSoon from '@/components/CommingSoon'
import { Breadcrumb } from '@/components/ui/breadcrumb'
import { tr } from 'framer-motion/client';
import React from 'react'

const ExamsPage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'কিতাব বিভাগ', href: '/division/kitab' },
    { label: 'পরীক্ষা', isActive : true},
  ];
    return (
    <div>
        <Breadcrumb items={breadcrumbItems} />
      <CommingSoon />
    </div>
  )
}

export default ExamsPage