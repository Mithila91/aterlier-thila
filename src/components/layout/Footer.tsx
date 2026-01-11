import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { LogoInline } from '@/components/ui/Logo';
import { FooterNewsletter } from './FooterNewsletter';

const footerLinks = {
  shop: [
    { href: '/collections/all', label: 'All Jewelry' },
    { href: '/collections/necklaces', label: 'Necklaces' },
    { href: '/collections/rings', label: 'Rings' },
    { href: '/collections/earrings', label: 'Earrings' },
    { href: '/collections/bracelets', label: 'Bracelets' },
  ],
  info: [
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
    { href: '/shipping', label: 'Shipping & Returns' },
    { href: '/care', label: 'Jewelry Care' },
    { href: '/faq', label: 'FAQ' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-soft-black text-warm-white" role="contentinfo">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <LogoInline variant="light" className="text-lg" />
            <p className="mt-6 font-sans text-sm text-soft-sand leading-relaxed max-w-xs">
              Sculptural jewelry designed to feel intentional and deeply personal. 
              Where elegance meets mysticism.
            </p>
            <div className="mt-6">
              <a
                href="https://instagram.com/atelierthila"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm text-soft-sand hover:text-muted-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-5 w-5" />
                <span>@atelierthila</span>
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-serif text-base mb-6">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-soft-sand hover:text-warm-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h3 className="font-serif text-base mb-6">Information</h3>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-soft-sand hover:text-warm-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-base mb-6">Stay Connected</h3>
            <p className="font-sans text-sm text-soft-sand mb-4">
              Subscribe to receive updates on new collections and exclusive offers.
            </p>
            <FooterNewsletter />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-sans text-xs text-soft-silver">
              © {currentYear} Atelier Thila. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-sans text-xs text-soft-silver hover:text-warm-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
