'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, SetStateAction } from 'react';
import { Breadcrumb } from '@/components/ui/breadcrumb'
import About from '@/components/About';
import { FeatureCardsGrid } from '@/components/sections/FeatureCardsGrid';
export default function OverviewPage() {
  // Sample image data - replace with your actual images
  const gridImages = [
    { id: 1, src: '/placeholder.jpg', alt: 'Bangladesh Image 1', title: 'Traditional Culture' },
    { id: 2, src: '/placeholder.jpg', alt: 'Bangladesh Image 2', title: 'Natural Beauty' },
    { id: 3, src: '/placeholder.jpg', alt: 'Bangladesh Image 3', title: 'Heritage Sites' },
    { id: 4, src: '/placeholder.jpg', alt: 'Bangladesh Image 4', title: 'Rural Life' },
    { id: 5, src: '/placeholder.jpg', alt: 'Bangladesh Image 5', title: 'Urban Development' },
    { id: 6, src: '/placeholder.jpg', alt: 'Bangladesh Image 6', title: 'Festivals' },
  ];

  const featureCards = [ 
    {
      id: 1,
      title: 'Learn about our history',
      image: {
        src: '/placeholder.jpg',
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
        src: '/placeholder.jpg',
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
        src: '/placeholder.jpg',
        alt: 'Students in traditional dress reading books'
      },
      cta: {
        text: 'Learn more',
        href: '/offerings'
      },
      bgColor: 'bg-purple-50'
    }
  ]

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  const breadcrumbItems = [
    { label: 'হোম', href: '/' },
    { label: 'এক নজরে বাংলাদেশ', isActive: true },
  ];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedImageIndex((prev) => 
        prev === gridImages.length - 1 ? 0 : prev + 1
      );
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [gridImages.length]);

  const handleImageClick = (index: SetStateAction<number>) => {
    setSelectedImageIndex(index);
  };

  const currentImage = gridImages[selectedImageIndex];
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <Breadcrumb items={breadcrumbItems} />


      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Auto-Sliding Main Image Display */}
        <div className="mb-8">
          <div className="relative w-full h-150 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              className="object-cover transition-all duration-1000 ease-in-out"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            
            {/* Image Title */}
            <div className="absolute bottom-4 left-4 text-white">
              <h2 className="text-xl font-semibold bg-black/60 px-4 py-2 rounded-lg backdrop-blur-sm">
                {currentImage.title}
              </h2>
            </div>

            {/* Slide Indicators (Small dots) */}
            <div className="absolute bottom-4 right-4 flex space-x-2">
              {gridImages.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === selectedImageIndex 
                      ? 'bg-white scale-125' 
                      : 'bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </main>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <About />
          <FeatureCardsGrid cards={featureCards} className='p-10'/>
      </div>
    </div>
  );
}