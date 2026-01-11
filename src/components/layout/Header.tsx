'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search, User } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { useCartStore, useCartQuantity } from '@/lib/store/cart';

const navLinks = [
  { href: '/collections/all', label: 'Shop' },
  { href: '/collections/new-arrivals', label: 'New Arrivals' },
  { href: '/collections/bestsellers', label: 'Bestsellers' },
  { href: '/about', label: 'About' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const openCart = useCartStore((state) => state.openCart);
  const cartQuantity = useCartQuantity();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${isScrolled ? 'bg-warm-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}
        `}
      >
        {/* Announcement Bar */}
        <div className="bg-soft-black text-warm-white py-2 text-center">
          <p className="font-sans text-xs tracking-wide">
            Free shipping on orders over 1000 SEK
          </p>
        </div>

        <nav className="container mx-auto px-4 lg:px-8" aria-label="Main navigation">
          <div className="flex h-16 lg:h-20 items-center justify-between">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-soft-black hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-sans text-sm text-soft-black hover:text-muted-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold focus-visible:ring-offset-2"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Logo */}
            <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
              <Logo variant="dark" />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                className="p-2 text-soft-black hover:text-muted-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              <Link
                href="/account"
                className="hidden sm:block p-2 text-soft-black hover:text-muted-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                aria-label="Account"
              >
                <User className="h-5 w-5" />
              </Link>

              <button
                onClick={openCart}
                className="relative p-2 text-soft-black hover:text-muted-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                aria-label={`Shopping cart with ${cartQuantity} items`}
              >
                <ShoppingBag className="h-5 w-5" />
                {cartQuantity > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center bg-soft-black text-warm-white text-xs font-sans rounded-full">
                    {cartQuantity > 9 ? '9+' : cartQuantity}
                  </span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-soft-black/50 z-50 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Menu Panel */}
            <motion.div
              id="mobile-menu"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-full max-w-sm bg-warm-white z-50 lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-soft-sand">
                  <Logo variant="dark" />
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 text-soft-black hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                    aria-label="Close menu"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-6">
                  <ul className="space-y-4">
                    {navLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block font-serif text-2xl text-soft-black hover:text-muted-gold transition-colors py-2"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="p-6 border-t border-soft-sand">
                  <Link
                    href="/account"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 font-sans text-sm text-soft-black hover:text-muted-gold transition-colors"
                  >
                    <User className="h-5 w-5" />
                    Account
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-[calc(2rem+4rem)] lg:h-[calc(2rem+5rem)]" />
    </>
  );
}
