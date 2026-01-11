import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductByHandle, getProductRecommendations, formatPrice } from '@/lib/shopify/api';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductCard } from '@/components/product/ProductCard';
import { AddToCartButton } from './AddToCartButton';
import { VariantSelector } from './VariantSelector';

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle).catch(() => null);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: product.seo.title || product.title,
    description: product.seo.description || product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.featuredImage
        ? [
            {
              url: product.featuredImage.url,
              width: product.featuredImage.width,
              height: product.featuredImage.height,
              alt: product.featuredImage.altText || product.title,
            },
          ]
        : [],
    },
  };
}

export const revalidate = 3600;

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = await getProductByHandle(handle).catch(() => null);

  if (!product) {
    notFound();
  }

  const recommendations = await getProductRecommendations(product.id).catch(() => []);

  const images = product.images.edges.map((edge) => edge.node);
  const variants = product.variants.edges.map((edge) => edge.node);
  const defaultVariant = variants[0];
  const hasMultipleVariants = variants.length > 1;

  const price = product.priceRange.minVariantPrice;
  const compareAtPrice = product.compareAtPriceRange.minVariantPrice;
  const hasDiscount =
    compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount);

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 font-sans text-sm text-soft-silver">
            <li>
              <Link href="/" className="hover:text-soft-black transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/products" className="hover:text-soft-black transition-colors">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span className="text-soft-black">{product.title}</span>
            </li>
          </ol>
        </nav>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Gallery */}
          <ProductGallery images={images} productTitle={product.title} />

          {/* Product Info */}
          <div className="lg:py-4">
            {/* Vendor */}
            {product.vendor && (
              <p className="font-sans text-xs text-soft-silver uppercase tracking-wide mb-2">
                {product.vendor}
              </p>
            )}

            {/* Title */}
            <h1 className="font-serif text-3xl md:text-4xl text-soft-black mb-4">
              {product.title}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-sans text-xl text-soft-black">
                {formatPrice(price.amount, price.currencyCode)}
              </span>
              {hasDiscount && (
                <span className="font-sans text-lg text-soft-silver line-through">
                  {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                </span>
              )}
              {hasDiscount && (
                <span className="px-2 py-1 bg-soft-black text-warm-white text-xs font-sans">
                  Sale
                </span>
              )}
            </div>

            {/* Availability */}
            {!product.availableForSale && (
              <p className="font-sans text-sm text-red-600 mb-6">Currently sold out</p>
            )}

            {/* Variant Selector */}
            {hasMultipleVariants && (
              <VariantSelector product={product} />
            )}

            {/* Add to Cart */}
            <div className="mb-8">
              <AddToCartButton
                variantId={defaultVariant.id}
                availableForSale={product.availableForSale}
              />
            </div>

            {/* Description */}
            <div className="border-t border-soft-sand pt-8">
              <h2 className="font-serif text-lg text-soft-black mb-4">Description</h2>
              <div
                className="font-sans text-charcoal leading-relaxed prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
            </div>

            {/* Product Details */}
            <div className="border-t border-soft-sand pt-8 mt-8">
              <h2 className="font-serif text-lg text-soft-black mb-4">Details</h2>
              <dl className="space-y-3 font-sans text-sm">
                {product.productType && (
                  <div className="flex">
                    <dt className="w-32 text-soft-silver">Type</dt>
                    <dd className="text-charcoal">{product.productType}</dd>
                  </div>
                )}
                {product.vendor && (
                  <div className="flex">
                    <dt className="w-32 text-soft-silver">Brand</dt>
                    <dd className="text-charcoal">{product.vendor}</dd>
                  </div>
                )}
                {product.tags.length > 0 && (
                  <div className="flex">
                    <dt className="w-32 text-soft-silver">Tags</dt>
                    <dd className="text-charcoal">{product.tags.join(', ')}</dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Shipping & Care */}
            <div className="border-t border-soft-sand pt-8 mt-8 space-y-4">
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer font-serif text-lg text-soft-black">
                  Shipping
                  <span className="transition-transform group-open:rotate-180">↓</span>
                </summary>
                <p className="mt-4 font-sans text-sm text-charcoal leading-relaxed">
                  Free shipping on orders over 1000 SEK. Standard delivery takes 3-5 business days. 
                  Express shipping available at checkout.
                </p>
              </details>

              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer font-serif text-lg text-soft-black">
                  Care Instructions
                  <span className="transition-transform group-open:rotate-180">↓</span>
                </summary>
                <p className="mt-4 font-sans text-sm text-charcoal leading-relaxed">
                  Store in a cool, dry place. Avoid contact with water, perfume, and harsh chemicals. 
                  Clean gently with a soft cloth.
                </p>
              </details>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <section className="mt-16 lg:mt-24 pt-16 border-t border-soft-sand">
            <h2 className="font-serif text-2xl md:text-3xl text-soft-black mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
              {recommendations.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
