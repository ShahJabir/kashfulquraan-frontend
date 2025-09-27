import CommingSoon from '@/components/CommingSoon';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const PlanPage = () => {
    const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'প্রতিষ্ঠার পরিকল্পনা', isActive: true },
  ];
  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <h1>PlanPage</h1>
      <CommingSoon />

    </div>
  )
}

export default PlanPage