'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Image as ShopifyImage } from '@/lib/shopify/types';

interface ProductGalleryProps {
  images: ShopifyImage[];
  productTitle: string;
}

export function ProductGallery({ images, productTitle }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const goToPrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-warm-white flex items-center justify-center">
        <span className="text-soft-silver font-serif">No images available</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row">
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 lg:flex-col lg:w-20 overflow-x-auto lg:overflow-y-auto lg:max-h-[600px]">
          {images.map((image, index) => (
            <button
              key={image.url}
              onClick={() => setSelectedIndex(index)}
              className={`
                relative flex-shrink-0 w-16 h-16 lg:w-full lg:h-20 overflow-hidden
                transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold
                ${selectedIndex === index ? 'ring-2 ring-soft-black' : 'opacity-60 hover:opacity-100'}
              `}
              aria-label={`View image ${index + 1} of ${images.length}`}
              aria-current={selectedIndex === index ? 'true' : 'false'}
            >
              <Image
                src={image.url}
                alt={image.altText || `${productTitle} - Image ${index + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main Image */}
      <div className="relative flex-1 aspect-square lg:aspect-[3/4] bg-warm-white overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative h-full w-full"
          >
            <Image
              src={images[selectedIndex].url}
              alt={images[selectedIndex].altText || `${productTitle} - Image ${selectedIndex + 1}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority={selectedIndex === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-warm-white/90 hover:bg-warm-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5 text-soft-black" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-warm-white/90 hover:bg-warm-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5 text-soft-black" />
            </button>
          </>
        )}

        {/* Image counter */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-soft-black/70 px-3 py-1">
            <span className="font-sans text-xs text-warm-white">
              {selectedIndex + 1} / {images.length}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
