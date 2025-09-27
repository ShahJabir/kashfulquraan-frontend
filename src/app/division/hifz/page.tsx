import CommingSoon from '@/components/CommingSoon'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const HifzPage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'হিফয বিভাগ', isActive : true},
  ];
  return (
    <div>
        <Breadcrumb items={breadcrumbItems} />
        <CommingSoon />
    </div>
  )
}

export default HifzPage