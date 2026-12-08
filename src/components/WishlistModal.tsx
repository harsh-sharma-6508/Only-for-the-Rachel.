import React from 'react';
import { formatINR } from '../data/catalog';
import { Product } from '../types/elavera';
import { ResilientImage } from './ResilientImage';

interface WishlistModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onAddToBag: (product: Product) => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({
  open,
  products,
  onClose,
  onRemoveWishlist,
  onAddToBag,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-title"
    >
      <div className="fixed inset-0 bg-scrim/50" onClick={onClose} />
      <div className="relative z-10 max-w-lg w-full rounded-xl bg-surface p-6 md:p-8 border border-outline-variant flex flex-col gap-5 shadow-2xl max-h-[85vh]">
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
          <div>
            <span className="font-label text-label-sm uppercase text-secondary tracking-wider">
              Only for Rachel
            </span>
            <h2
              id="wishlist-title"
              className="font-display text-headline-sm text-on-surface"
            >
              Saved Atelier Favourites
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col gap-3">
          {products.length === 0 ? (
            <div className="rounded-lg bg-surface-container-low p-6 text-center flex flex-col items-center gap-2">
              <span
                className="material-symbols-outlined text-[28px] text-secondary"
                aria-hidden="true"
              >
                favorite
              </span>
              <p className="font-title text-title-md text-on-surface">
                No saved rituals yet
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Tap the heart icon on any ELAVÉRA creation to save it for Rachel.
              </p>
            </div>
          ) : (
            products.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-lg bg-surface-container-low"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackLabel={item.category}
                  className="w-14 h-16 object-cover rounded-sm shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-label text-label-sm uppercase text-secondary">
                    {item.category}
                  </span>
                  <p className="font-title text-title-sm text-on-surface truncate">
                    {item.name}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {formatINR(item.price)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onAddToBag(item)}
                    className="rounded-full bg-primary text-on-primary px-3.5 py-2 font-label text-label-sm hover:bg-primary-container transition-colors"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveWishlist(item.id)}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="p-1.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-variant transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
