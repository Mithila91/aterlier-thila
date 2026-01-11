import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getProducts, getCollections } from '@/lib/shopify/api';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { NewsletterForm } from '@/components/ui/NewsletterForm';

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  // Fetch featured products
  const products = await getProducts({ first: 8 }).catch(() => []);
  const collections = await getCollections(4).catch(() => []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-soft-black">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-b from-soft-black/60 via-soft-black/40 to-soft-black/80 z-10" />
        <div className="absolute inset-0 bg-charcoal">
          {/* Placeholder gradient when no hero image */}
          <div className="absolute inset-0 bg-gradient-to-br from-soft-black via-charcoal to-soft-black opacity-90" />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-warm-white mb-6 animate-fade-in">
            Elegance, Reimagined
          </h1>
          <p className="font-sans text-lg md:text-xl text-soft-sand mb-8 max-w-2xl mx-auto animate-slide-up">
            Where elegance meets mysticism. Sculptural jewelry designed to feel intentional 
            and deeply personal.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
            <Link href="/products">
              <Button variant="secondary" size="lg">
                Shop Collection
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="border-warm-white text-warm-white hover:bg-warm-white hover:text-soft-black">
                Our Story
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-warm-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-warm-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="py-20 lg:py-32 px-4 bg-warm-white">
        <div className="container mx-auto max-w-4xl text-center">
          <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-soft-black leading-relaxed">
            "We don't ask for attention.{' '}
            <span className="text-muted-gold">We take space.</span>"
          </blockquote>
          <p className="mt-8 font-sans text-lg text-charcoal max-w-2xl mx-auto">
            Each piece is designed to feel sculptural, intentional, and deeply personal—not just 
            something you wear, but something you carry with you.
          </p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 lg:py-24 px-4 bg-soft-sand/30">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-soft-black">
                Featured Pieces
              </h2>
              <p className="mt-2 font-sans text-charcoal">
                Discover our most coveted designs
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-2 font-sans text-sm text-soft-black hover:text-muted-gold transition-colors group"
            >
              View All
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
              {products.slice(0, 8).map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index < 4}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-warm-white border border-soft-sand">
              <p className="font-serif text-xl text-soft-black mb-2">Products coming soon</p>
              <p className="font-sans text-charcoal text-sm">
                Connect your Shopify store to display your catalog here.
              </p>
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link href="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      {collections.length > 0 && (
        <section className="py-16 lg:py-24 px-4 bg-warm-white">
          <div className="container mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl text-soft-black mb-12 text-center">
              Shop by Collection
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {collections.slice(0, 4).map((collection) => (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.handle}`}
                  className="group relative aspect-[16/9] overflow-hidden bg-charcoal"
                >
                  {collection.image ? (
                    <Image
                      src={collection.image.url}
                      alt={collection.image.altText || collection.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-soft-black" />
                  )}
                  <div className="absolute inset-0 bg-soft-black/40 group-hover:bg-soft-black/30 transition-colors" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                    <h3 className="font-serif text-2xl md:text-3xl text-warm-white mb-2">
                      {collection.title}
                    </h3>
                    <span className="font-sans text-sm text-soft-sand flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Explore Collection
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      <section className="py-16 lg:py-24 px-4 bg-soft-black text-warm-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Placeholder */}
            <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-soft-black flex items-center justify-center">
                <span className="font-serif text-soft-silver text-sm">Image placeholder</span>
              </div>
            </div>

            {/* Content */}
            <div className="lg:py-8">
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                About the Brand
              </h2>
              <div className="space-y-4 font-sans text-soft-sand">
                <p>
                  This brand was born from a feeling of absence. Growing up in Sweden, there 
                  was always something missing—jewelry that felt expressive, emotional, and bold, 
                  yet still wearable in everyday life.
                </p>
                <p>
                  Much of the Scandinavian jewelry landscape leans toward strict minimalism, 
                  often leaving little room for mysticism, romance, or fantasy. This brand was 
                  created to fill that space.
                </p>
                <p>
                  Over time, that idea evolved into a clear vision: to create jewelry that 
                  elevates even the most refined look with a quiet edge, offering something 
                  expressive and unexpected while remaining timeless, thoughtful, and wearable.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/about">
                  <Button variant="secondary">Read Our Story</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 px-4 bg-warm-white">
        <div className="container mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-soft-black mb-12 text-center">
            Our Promise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                title: 'Sculptural Design',
                description:
                  'Each piece exists at the intersection of modern design and quiet mysticism, made to be worn close to the skin.',
              },
              {
                title: 'Intentional Craft',
                description:
                  'Pieces that feel grounding, powerful, and intimate—designed to be worn every day, yet never feel ordinary.',
              },
              {
                title: 'Timeless Expression',
                description:
                  'Jewelry that evokes emotion, confidence, and connection, without the need for excess or explanation.',
              },
            ].map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-12 h-px bg-muted-gold mx-auto mb-6" />
                <h3 className="font-serif text-xl text-soft-black mb-4">
                  {value.title}
                </h3>
                <p className="font-sans text-charcoal leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 lg:py-24 px-4 bg-charcoal text-warm-white">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">
            Join the Atelier
          </h2>
          <p className="font-sans text-soft-sand mb-8">
            Be the first to know about new collections, exclusive pieces, and the stories 
            behind our designs.
          </p>
          <NewsletterForm variant="dark" />
          <p className="mt-4 font-sans text-xs text-soft-silver">
            By subscribing, you agree to our Privacy Policy.
          </p>
        </div>
      </section>
    </div>
  );
}
