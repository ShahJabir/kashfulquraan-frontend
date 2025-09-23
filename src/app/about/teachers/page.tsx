import Committee from '@/components/Committee'
import { FeatureCardsGrid } from '@/components/sections/FeatureCardsGrid'
import { Breadcrumb } from '@/components/ui/breadcrumb'

import React from 'react'

const teachersPage = () => {
  const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'শিক্ষকবৃন্দ', isActive: true },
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
        <Committee />
        <div className="max-w-7xl mx-auto">
        <FeatureCardsGrid cards={featureCards} />
        </div>
    </div>
  )
}

export default teachersPage