import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Discover the story behind Atelier Thila. Sculptural jewelry born from a feeling of absence, designed to feel expressive, emotional, and bold.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-soft-black">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-soft-black to-charcoal" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-warm-white mb-6">
            About Atelier Thila
          </h1>
          <p className="font-sans text-lg md:text-xl text-soft-sand">
            Where elegance meets mysticism
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 lg:py-24 px-4 bg-warm-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-soft-black mb-6">
              Introduction
            </h2>
            <div className="w-16 h-px bg-muted-gold mx-auto" />
          </div>

          <div className="space-y-6 font-sans text-lg text-charcoal leading-relaxed">
            <p>
              This brand was created to explore the relationship between jewelry and the body. 
              Each piece is designed to feel sculptural, intentional, and deeply personal, not 
              just something you wear, but something you carry with you.
            </p>
            <p>
              Rooted in strong forms and calm expression, the brand exists at the intersection 
              of modern design and quiet mysticism. Our jewelry is made to be worn close to the 
              skin, becoming part of the body rather than an accessory placed on top of it.
            </p>
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section className="py-16 lg:py-24 px-4 bg-soft-sand/30">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-soft-black mb-6">
                Purpose
              </h2>
              <div className="space-y-4 font-sans text-charcoal leading-relaxed">
                <p>
                  Our purpose is to create jewelry that holds presence. Pieces that feel 
                  grounding, powerful, and intimate, designed to be worn every day, yet 
                  never feel ordinary.
                </p>
                <p>
                  We believe jewelry should evoke emotion, confidence, and connection, 
                  without the need for excess or explanation.
                </p>
              </div>
            </div>
            <div className="relative aspect-square bg-charcoal">
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-soft-black flex items-center justify-center">
                <span className="font-serif text-soft-silver text-sm">Image</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Brand */}
      <section className="py-16 lg:py-24 px-4 bg-soft-black text-warm-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-6">
              About the Brand
            </h2>
            <div className="w-16 h-px bg-muted-gold mx-auto" />
          </div>

          <div className="space-y-6 font-sans text-lg text-soft-sand leading-relaxed">
            <p>
              This brand was born from a feeling of absence.
            </p>
            <p>
              Growing up in Sweden, there was always something missing—jewelry that felt 
              expressive, emotional, and bold, yet still wearable in everyday life. Much of 
              the Scandinavian jewelry landscape leans toward strict minimalism, often 
              leaving little room for mysticism, romance, or fantasy.
            </p>
            <p>
              This brand was created to fill that space.
            </p>
            <p>
              Rather than looking outward, the focus has always been inward—on what was 
              missing here, at home. A desire to offer something different to the Swedish 
              market: sculptural statement pieces that feel powerful, poetic, and personal, 
              without losing elegance or wearability.
            </p>
            <p>
              Over time, that idea evolved into a clear vision: to create jewelry that 
              elevates even the most refined look with a quiet edge, offering something 
              expressive and unexpected while remaining timeless, thoughtful, and wearable.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Voice */}
      <section className="py-16 lg:py-24 px-4 bg-warm-white">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-soft-black mb-6">
              Our Voice
            </h2>
            <blockquote className="font-serif text-2xl text-soft-black italic">
              &ldquo;We don&apos;t ask for attention. We take space.&rdquo;
            </blockquote>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: 'Edgy',
                description: 'We speak softly, but with clarity and confidence.',
              },
              {
                title: 'Confident',
                description: 'Crafted in sterling silver with a soft gold finish.',
              },
              {
                title: 'Sensual',
                description: 'Designed to be worn close to the body.',
              },
            ].map((trait, index) => (
              <div key={index} className="text-center p-6 border border-soft-sand">
                <h3 className="font-serif text-xl text-soft-black mb-3">{trait.title}</h3>
                <p className="font-sans text-sm text-charcoal">{trait.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 px-4 bg-charcoal text-warm-white text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Discover the Collection
          </h2>
          <p className="font-sans text-soft-sand mb-8">
            Explore our sculptural pieces and find jewelry that speaks to you.
          </p>
          <Link href="/products">
            <Button variant="secondary" size="lg">
              Shop Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
