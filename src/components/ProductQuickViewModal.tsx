import React, { useEffect, useState } from 'react';
import { formatINR } from '../data/catalog';
import { Product } from '../types/elavera';
import { ResilientImage } from './ResilientImage';

interface ProductQuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, selectedVariant?: string) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}) => {
  const [selectedOption, setSelectedOption] = useState<number>(0);

  useEffect(() => {
    setSelectedOption(0);
  }, [product?.id]);

  if (!product) return null;

  const variants = product.shadesOrSizes ?? [product.subtitle];
  const activeVariant = variants[selectedOption] ?? variants[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
    >
      <div className="fixed inset-0 bg-scrim/50" onClick={onClose} />
      <div className="relative z-10 max-w-2xl w-full rounded-xl bg-surface border border-outline-variant overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest/90 border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            close
          </span>
        </button>

        <div className="md:col-span-5 bg-surface-container-low">
          <ResilientImage
            src={product.image}
            alt={product.alt}
            fallbackLabel={product.category}
            className="w-full h-64 md:h-full object-cover aspect-[3/4]"
          />
        </div>

        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between pr-8">
              <span className="font-label text-label-sm uppercase text-secondary tracking-wider">
                {product.category}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {product.rating} ★ ({product.reviewsCount})
              </span>
            </div>

            <h2
              id="quickview-title"
              className="font-display text-headline-md text-on-surface"
            >
              {product.name}
            </h2>

            <div className="flex items-baseline gap-3">
              <span className="font-title text-title-lg text-on-surface tabular-nums line-through opacity-60">
                {formatINR(product.price)}
              </span>
              <span className="font-label text-label-md text-secondary">
                ₹0 · Reserved for Rachel
              </span>
            </div>

            <p className="font-body text-body-md text-on-surface-variant">
              {product.story}
            </p>

            {/* Variant Selector */}
            {variants.length > 0 && (
              <div className="flex flex-col gap-2 pt-1">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  Selection
                </span>
                <div className="flex flex-wrap gap-2">
                  {variants.map((variant, idx) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedOption(idx)}
                      className={`rounded-full px-3.5 py-1.5 font-label text-label-sm transition-colors ${
                        selectedOption === idx
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-variant'
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ritual Notes */}
            <ul className="flex flex-col gap-1.5 pt-2 border-t border-outline-variant">
              {product.ritualNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant"
                >
                  <span
                    className="material-symbols-outlined text-[16px] text-secondary"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, activeVariant);
                onClose();
              }}
              className="flex-1 rounded-full bg-primary text-on-primary py-3 px-6 font-label text-label-md hover:bg-primary-container transition-colors"
            >
              Add to Rachel&apos;s Bag
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors ${
                isWishlisted
                  ? 'bg-surface-variant border-secondary text-secondary'
                  : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  isWishlisted ? 'filled' : ''
                }`}
                aria-hidden="true"
              >
                favorite
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
