import CommingSoon from '@/components/CommingSoon';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const MediaPage = () => {
    const breadcrumbItems = [
      { label: 'হোম', href: '/' },
      { label: 'মিডিয়া', isActive: true },
    ];
  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <CommingSoon />
    </div>
  )
}

export default MediaPage
