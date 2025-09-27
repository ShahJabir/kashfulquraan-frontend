import CommingSoon from '@/components/CommingSoon'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const RulesPage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'কিতাব বিভাগ', href: '/division/kitab' },
    { label: 'নিয়মাবলী', isActive : true},
  ];
  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <CommingSoon />
    </div>
  )
}

export default RulesPage