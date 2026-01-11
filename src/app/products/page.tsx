import type { Metadata } from 'next';
import { getProducts } from '@/lib/shopify/api';
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Shop All Jewelry',
  description:
    'Explore our complete collection of sculptural jewelry. Handcrafted pieces designed to feel intentional and deeply personal.',
};

export const revalidate = 3600;

// Loading component for products
function ProductsGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
      {Array.from({ length: 8 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

// Products grid component
async function ProductsGrid({
  searchParams,
}: {
  searchParams: { sort?: string; q?: string };
}) {
  const { sort, q } = searchParams;

  // Map sort parameter to Shopify sort key
  const sortMapping: Record<string, { sortKey: string; reverse: boolean }> = {
    'price-asc': { sortKey: 'PRICE', reverse: false },
    'price-desc': { sortKey: 'PRICE', reverse: true },
    'date-desc': { sortKey: 'CREATED_AT', reverse: true },
    'date-asc': { sortKey: 'CREATED_AT', reverse: false },
    'title-asc': { sortKey: 'TITLE', reverse: false },
    'title-desc': { sortKey: 'TITLE', reverse: true },
    'best-selling': { sortKey: 'BEST_SELLING', reverse: false },
  };

  const { sortKey, reverse } = sortMapping[sort || 'best-selling'] || sortMapping['best-selling'];

  const products = await getProducts({
    first: 50,
    sortKey,
    reverse,
    query: q,
  }).catch(() => []);

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="font-serif text-xl text-soft-black mb-2">No products found</p>
        <p className="font-sans text-charcoal">
          {q ? `No results for "${q}". Try a different search term.` : 'Check back soon for new arrivals.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 8} />
      ))}
    </div>
  );
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string; q?: string }>;
}) {
  const params = await searchParams;
  const { sort, q } = params;

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 lg:mb-12">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-soft-black">
            {q ? `Search: "${q}"` : 'Shop All'}
          </h1>
          <p className="mt-2 font-sans text-charcoal">
            Discover our complete collection of sculptural jewelry
          </p>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6 border-b border-soft-sand">
          {/* Sort Dropdown */}
          <div className="flex items-center gap-4">
            <label htmlFor="sort" className="font-sans text-sm text-charcoal">
              Sort by:
            </label>
            <select
              id="sort"
              defaultValue={sort || 'best-selling'}
              className="font-sans text-sm text-soft-black bg-transparent border border-soft-sand px-3 py-2 pr-8 focus:outline-none focus:border-muted-gold cursor-pointer"
              onChange={(e) => {
                const url = new URL(window.location.href);
                url.searchParams.set('sort', e.target.value);
                window.location.href = url.toString();
              }}
            >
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
        <Suspense fallback={<ProductsGridSkeleton />}>
          <ProductsGrid searchParams={params} />
        </Suspense>
      </div>
    </div>
  );
}
