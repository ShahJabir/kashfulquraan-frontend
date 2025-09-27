import CommingSoon from '@/components/CommingSoon'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const NuraniPage = () => {
    const breadcrumbItems = [
        { label: 'হোম', href: '/' },
        { label: 'হিফয বিভাগ', href: '/division/hifz' },
        { label: 'নূরাণী মক্তব বিভাগ', isActive: true },
    ];
  return (
    <div>
        <Breadcrumb items={breadcrumbItems} />
      <CommingSoon />
    </div>
  )
}

export default NuraniPage