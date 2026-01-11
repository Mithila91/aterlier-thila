'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Product } from '@/lib/shopify/types';
import { formatPrice, getProductUrl } from '@/lib/shopify/api';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const price = product.priceRange.minVariantPrice;
  const compareAtPrice = product.compareAtPriceRange.minVariantPrice;
  const hasDiscount =
    compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      <Link
        href={getProductUrl(product.handle)}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold focus-visible:ring-offset-4"
        aria-label={`View ${product.title} - ${formatPrice(price.amount, price.currencyCode)}`}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-warm-white">
          {product.featuredImage ? (
            <Image
              src={product.featuredImage.url}
              alt={product.featuredImage.altText || product.title}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              priority={priority}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-soft-sand">
              <span className="text-soft-silver font-serif text-sm">No image</span>
            </div>
          )}
          
          {/* Sale badge */}
          {hasDiscount && (
            <span className="absolute left-3 top-3 bg-soft-black px-2 py-1 text-xs font-sans text-warm-white">
              Sale
            </span>
          )}

          {/* Out of stock overlay */}
          {!product.availableForSale && (
            <div className="absolute inset-0 flex items-center justify-center bg-soft-black/40">
              <span className="bg-warm-white px-4 py-2 font-sans text-sm text-soft-black">
                Sold Out
              </span>
            </div>
          )}

          {/* Quick view on hover */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="bg-soft-black/90 px-4 py-3 text-center">
              <span className="font-sans text-sm text-warm-white">Quick View</span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-1">
          <h3 className="font-serif text-lg text-soft-black group-hover:text-charcoal transition-colors line-clamp-2">
            {product.title}
          </h3>
          
          <div className="flex items-center gap-2">
            <span className="font-sans text-sm text-charcoal">
              {formatPrice(price.amount, price.currencyCode)}
            </span>
            {hasDiscount && (
              <span className="font-sans text-sm text-soft-silver line-through">
                {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
              </span>
            )}
          </div>

          {product.vendor && (
            <p className="font-sans text-xs text-soft-silver uppercase tracking-wide">
              {product.vendor}
            </p>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

// Skeleton for loading states
export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-soft-sand" />
      <div className="mt-4 space-y-2">
        <div className="h-5 w-3/4 bg-soft-sand" />
        <div className="h-4 w-1/4 bg-soft-sand" />
      </div>
    </div>
  );
}
