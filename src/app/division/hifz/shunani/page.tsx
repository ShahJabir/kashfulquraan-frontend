import CommingSoon from '@/components/CommingSoon'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const ShunaniPage = () => {
    const breadcrumbItems = [
        { label: 'হোম', href: '/' },
        { label: 'হিফয বিভাগ', href: '/division/hifz' },
        { label: 'শুনানি বিভাগ', isActive: true },
    ];
  return (
    <div>
        <Breadcrumb items={breadcrumbItems} />  
      <CommingSoon />
    </div>
  )
}

export default ShunaniPage