'use client';

import { useState } from 'react';
import { useCartStore } from '@/lib/store/cart';
import { Button } from '@/components/ui/Button';

interface AddToCartButtonProps {
  variantId: string;
  availableForSale: boolean;
}

export function AddToCartButton({ variantId, availableForSale }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem, isLoading } = useCartStore();

  const handleAddToCart = async () => {
    await addItem(variantId, quantity);
  };

  return (
    <div className="space-y-4">
      {/* Quantity Selector */}
      <div className="flex items-center gap-4">
        <label htmlFor="quantity" className="font-sans text-sm text-soft-black">
          Quantity
        </label>
        <div className="flex items-center border border-soft-sand">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
            className="p-3 text-soft-black hover:bg-soft-sand transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-muted-gold"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <input
            type="number"
            id="quantity"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-16 text-center font-sans text-sm text-soft-black bg-transparent border-x border-soft-sand py-3 focus:outline-none"
            aria-label="Quantity"
          />
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="p-3 text-soft-black hover:bg-soft-sand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-muted-gold"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <Button
        onClick={handleAddToCart}
        disabled={!availableForSale || isLoading}
        isLoading={isLoading}
        fullWidth
        size="lg"
      >
        {availableForSale ? 'Add to Cart' : 'Sold Out'}
      </Button>
    </div>
  );
}
