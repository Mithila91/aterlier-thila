import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getCollectionByHandle } from '@/lib/shopify/api';
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard';
import { Suspense } from 'react';

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ sort?: string }>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { handle } = await params;
  const collection = await getCollectionByHandle(handle).catch(() => null);

  if (!collection) {
    return {
      title: 'Collection Not Found',
    };
  }

  return {
    title: collection.seo.title || collection.title,
    description: collection.seo.description || collection.description,
  };
}

export const revalidate = 3600;

// Loading component
function ProductsGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default async function CollectionPage({ params, searchParams }: CollectionPageProps) {
  const { handle } = await params;
  const { sort } = await searchParams;

  // Map sort parameter to Shopify sort key
  const sortMapping: Record<string, { sortKey: string; reverse: boolean }> = {
    'price-asc': { sortKey: 'PRICE', reverse: false },
    'price-desc': { sortKey: 'PRICE', reverse: true },
    'date-desc': { sortKey: 'CREATED', reverse: true },
    'date-asc': { sortKey: 'CREATED', reverse: false },
    'title-asc': { sortKey: 'TITLE', reverse: false },
    'title-desc': { sortKey: 'TITLE', reverse: true },
    'best-selling': { sortKey: 'BEST_SELLING', reverse: false },
    'manual': { sortKey: 'MANUAL', reverse: false },
  };

  const { sortKey, reverse } = sortMapping[sort || 'manual'] || sortMapping['manual'];

  const collection = await getCollectionByHandle(handle, {
    first: 50,
    sortKey,
    reverse,
  }).catch(() => null);

  if (!collection) {
    notFound();
  }

  const products = collection.products.edges.map((edge) => edge.node);

  return (
    <div className="min-h-screen">
      {/* Collection Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-soft-black">
        {collection.image ? (
          <>
            <Image
              src={collection.image.url}
              alt={collection.image.altText || collection.title}
              fill
              className="object-cover opacity-50"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-soft-black/80 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-soft-black" />
        )}

        <div className="relative z-10 text-center px-4">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-warm-white mb-4">
            {collection.title}
          </h1>
          {collection.description && (
            <p className="font-sans text-lg text-soft-sand max-w-2xl mx-auto">
              {collection.description}
            </p>
          )}
        </div>
      </section>

      {/* Products */}
      <section className="py-12 lg:py-16 px-4">
        <div className="container mx-auto">
          {/* Sort & Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-soft-sand">
            <p className="font-sans text-sm text-soft-silver">
              {products.length} {products.length === 1 ? 'product' : 'products'}
            </p>

            <div className="flex items-center gap-4">
              <label htmlFor="sort" className="font-sans text-sm text-charcoal">
                Sort by:
              </label>
              <select
                id="sort"
                defaultValue={sort || 'manual'}
                className="font-sans text-sm text-soft-black bg-transparent border border-soft-sand px-3 py-2 pr-8 focus:outline-none focus:border-muted-gold cursor-pointer"
                onChange={(e) => {
                  const url = new URL(window.location.href);
                  url.searchParams.set('sort', e.target.value);
                  window.location.href = url.toString();
                }}
              >
                <option value="manual">Featured</option>
                <option value="best-selling">Best Selling</option>
                <option value="date-desc">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title-asc">A-Z</option>
                <option value="title-desc">Z-A</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {products.length > 0 ? (
            <Suspense fallback={<ProductsGridSkeleton />}>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
                {products.map((product, index) => (
                  <ProductCard key={product.id} product={product} priority={index < 8} />
                ))}
              </div>
            </Suspense>
          ) : (
            <div className="text-center py-16">
              <p className="font-serif text-xl text-soft-black mb-2">No products yet</p>
              <p className="font-sans text-charcoal">
                Check back soon for new arrivals in this collection.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
