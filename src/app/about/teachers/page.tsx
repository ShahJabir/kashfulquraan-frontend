import Committee from '@/components/Committee'
import { FeatureCardsGrid } from '@/components/sections/FeatureCardsGrid'
import { Breadcrumb } from '@/components/ui/breadcrumb'

import React from 'react'

const teachersPage = () => {
  const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'শিক্ষক মন্ডলীর তথ্য', isActive: true },
  ];

  const featureCards = [ 
    {
      id: 1,
      title: 'Learn about our history',
      image: {
        src: '/api/placeholder/400/300',
        alt: 'Historical Islamic architecture with arched corridors'
      },
      cta: {
        text: 'Learn more',
        href: '/history'
      },
      bgColor: 'bg-blue-50'
    },
    {
      id: 2,
      title: 'Our Mission and Vision',
      image: {
        src: '/api/placeholder/400/300',
        alt: 'Beautiful white mosque with blue sky background'
      },
      cta: {
        text: 'Learn more',
        href: '/mission-vision'
      },
      bgColor: 'bg-blue-50'
    },
    {
      id: 3,
      title: 'See what we offer at a glance',
      image: {
        src: '/api/placeholder/400/300',
        alt: 'Students in traditional dress reading books'
      },
      cta: {
        text: 'Learn more',
        href: '/offerings'
      },
      bgColor: 'bg-purple-50'
    }
  ]
  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="text-center mb-6">
          <div className="inline-block">
            <h2 className="text-4xl md:text-5xl font-bold mb-2
            pt-3 font-serif bg-gradient-to-r from-[#8b6914] to-[#d4af37] bg-clip-text text-transparent">
              শিক্ষক মন্ডলীর তথ্য
            </h2>
            <div className="h-1 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full mx-auto w-20"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
            আমাদের অভিজ্ঞ ও দক্ষ শিক্ষকমন্ডলীর সাথে পরিচিত হন
          </p>
        </div>
        <Committee />
        <div className="my-16 px-4 md:px-8 lg:px-16">
        <FeatureCardsGrid cards={featureCards} />
        </div>
    </div>
  )
}

export default teachersPage