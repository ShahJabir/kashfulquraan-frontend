import CommingSoon from '@/components/CommingSoon';
// import Courses from '@/components/Courses'
import { Breadcrumb } from '@/components/ui/breadcrumb';
import React from 'react'

const DivisionPage = () => {
  const breadcrumbItems = [
    { label: "হোম", href: "/" },
    { label: "বিভাগ", isActive: true },
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <CommingSoon />
        {/* <Courses /> */}
    </div>
  )
}

export default DivisionPage
