'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCartStore, useCartItems, useCartTotal } from '@/lib/store/cart';
import { formatPrice } from '@/lib/shopify/api';
import { Button } from '@/components/ui/Button';

export function CartDrawer() {
  const { isOpen, isLoading, closeCart, initializeCart, updateItemQuantity, removeItem, cart } =
    useCartStore();
  const items = useCartItems();
  const total = useCartTotal();

  // Initialize cart on mount
  useEffect(() => {
    initializeCart();
  }, [initializeCart]);

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeCart();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-soft-black/50 z-50"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-warm-white z-50 flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-soft-sand">
              <h2 className="font-serif text-xl text-soft-black">Your Cart</h2>
              <button
                onClick={closeCart}
                className="p-2 text-soft-black hover:text-charcoal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                aria-label="Close cart"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Cart Content */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <ShoppingBag className="h-16 w-16 text-soft-sand mb-4" />
                <p className="font-serif text-lg text-soft-black mb-2">Your cart is empty</p>
                <p className="font-sans text-sm text-soft-silver mb-6">
                  Discover our collection and find something you love.
                </p>
                <Button onClick={closeCart} variant="primary">
                  <Link href="/collections/all">Continue Shopping</Link>
                </Button>
              </div>
            ) : (
              <>
                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 pb-4 border-b border-soft-sand last:border-0"
                    >
                      {/* Product Image */}
                      <div className="relative w-20 h-24 flex-shrink-0 bg-soft-sand overflow-hidden">
                        {item.merchandise.product.featuredImage ? (
                          <Image
                            src={item.merchandise.product.featuredImage.url}
                            alt={
                              item.merchandise.product.featuredImage.altText ||
                              item.merchandise.product.title
                            }
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-soft-silver text-xs">No image</span>
                          </div>
                        )}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/products/${item.merchandise.product.handle}`}
                          onClick={closeCart}
                          className="font-serif text-sm text-soft-black hover:text-muted-gold transition-colors line-clamp-2"
                        >
                          {item.merchandise.product.title}
                        </Link>

                        {/* Variant */}
                        {item.merchandise.title !== 'Default Title' && (
                          <p className="font-sans text-xs text-soft-silver mt-1">
                            {item.merchandise.title}
                          </p>
                        )}

                        {/* Price */}
                        <p className="font-sans text-sm text-charcoal mt-1">
                          {formatPrice(
                            item.merchandise.price.amount,
                            item.merchandise.price.currencyCode
                          )}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center border border-soft-sand">
                            <button
                              onClick={() =>
                                updateItemQuantity(item.id, Math.max(0, item.quantity - 1))
                              }
                              disabled={isLoading}
                              className="p-1.5 text-soft-black hover:bg-soft-sand transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 font-sans text-sm text-soft-black min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                              disabled={isLoading}
                              className="p-1.5 text-soft-black hover:bg-soft-sand transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeItem(item.id)}
                            disabled={isLoading}
                            className="font-sans text-xs text-soft-silver hover:text-soft-black transition-colors disabled:opacity-50 ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                            aria-label={`Remove ${item.merchandise.product.title} from cart`}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cart Footer */}
                <div className="border-t border-soft-sand p-4 space-y-4">
                  {/* Subtotal */}
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-sm text-soft-black">Subtotal</span>
                    <span className="font-serif text-lg text-soft-black">
                      {total ? formatPrice(total.amount, total.currencyCode) : '-'}
                    </span>
                  </div>

                  <p className="font-sans text-xs text-soft-silver text-center">
                    Shipping and taxes calculated at checkout.
                  </p>

                  {/* Checkout Button */}
                  <a
                    href={cart?.checkoutUrl}
                    className="w-full px-8 py-4 text-lg inline-flex items-center justify-center font-sans font-medium bg-soft-black text-warm-white hover:bg-charcoal transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-muted-gold disabled:pointer-events-none disabled:opacity-50 text-center"
                  >
                    Proceed to Checkout
                  </a>

                  {/* Continue Shopping */}
                  <button
                    onClick={closeCart}
                    className="w-full font-sans text-sm text-soft-black hover:text-muted-gold transition-colors text-center py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
                  >
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
