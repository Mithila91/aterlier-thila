'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Product } from '@/lib/shopify/types';

interface VariantSelectorProps {
  product: Product;
}

export function VariantSelector({ product }: VariantSelectorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const variants = product.variants.edges.map((edge) => edge.node);
  const options = product.options;

  // Initialize selected options from URL or default to first variant
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    options.forEach((option) => {
      const urlValue = searchParams.get(option.name.toLowerCase());
      initial[option.name] = urlValue || option.values[0];
    });
    return initial;
  });

  // Find the currently selected variant
  const selectedVariant = variants.find((variant) =>
    variant.selectedOptions.every(
      (opt) => selectedOptions[opt.name] === opt.value
    )
  );

  // Update URL when options change
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(selectedOptions).forEach(([name, value]) => {
      params.set(name.toLowerCase(), value);
    });
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [selectedOptions, router]);

  // Check if an option combination is available
  const isOptionAvailable = (optionName: string, value: string): boolean => {
    const testOptions = { ...selectedOptions, [optionName]: value };
    return variants.some(
      (variant) =>
        variant.availableForSale &&
        variant.selectedOptions.every((opt) => testOptions[opt.name] === opt.value)
    );
  };

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: value,
    }));
  };

  if (options.length === 0 || (options.length === 1 && options[0].values.length === 1)) {
    return null;
  }

  return (
    <div className="space-y-6 mb-8">
      {options.map((option) => (
        <div key={option.id}>
          <fieldset>
            <legend className="font-sans text-sm text-soft-black mb-3">
              {option.name}
              <span className="text-soft-silver ml-2">
                — {selectedOptions[option.name]}
              </span>
            </legend>
            
            <div className="flex flex-wrap gap-2" role="radiogroup">
              {option.values.map((value) => {
                const isSelected = selectedOptions[option.name] === value;
                const isAvailable = isOptionAvailable(option.name, value);

                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={!isAvailable}
                    onClick={() => handleOptionChange(option.name, value)}
                    className={`
                      px-4 py-2 font-sans text-sm border transition-all
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold focus-visible:ring-offset-2
                      ${
                        isSelected
                          ? 'border-soft-black bg-soft-black text-warm-white'
                          : isAvailable
                          ? 'border-soft-sand text-soft-black hover:border-charcoal'
                          : 'border-soft-sand text-soft-silver opacity-50 cursor-not-allowed line-through'
                      }
                    `}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      ))}

      {/* Selected Variant Availability */}
      {selectedVariant && !selectedVariant.availableForSale && (
        <p className="font-sans text-sm text-red-600">
          This combination is currently sold out.
        </p>
      )}
    </div>
  );
}
