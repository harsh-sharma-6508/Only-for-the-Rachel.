import React, { useState } from 'react';
import { formatINR } from '../data/catalog';
import { BagItem } from '../types/elavera';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onRestoreSignatureEdit: () => void;
  onProceedToCheckout: () => void;
}

export const BagDrawer: React.FC<BagDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onRestoreSignatureEdit,
  onProceedToCheckout,
}) => {
  const [activeTab, setActiveTab] = useState<'bag' | 'payment'>('bag');

  if (!open) return null;

  const originalTotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-title"
    >
      <div
        className="fixed inset-0 bg-scrim/40 transition-opacity"
        onClick={onClose}
      />
      {/* Desktop right drawer / Mobile bottom sheet */}
      <div className="fixed inset-x-0 bottom-0 md:inset-x-auto md:inset-y-0 md:right-0 w-full md:max-w-md max-h-[88vh] md:max-h-none rounded-t-xl md:rounded-none bg-surface text-on-surface p-5 md:p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-outline-variant shadow-2xl">
        <div className="flex flex-col min-h-0 flex-1">
          <div className="flex items-center justify-between pb-4 border-b border-outline-variant shrink-0">
            <h2
              id="bag-title"
              className="font-display text-headline-sm text-on-surface"
            >
              Rachel&apos;s Atelier Bag
              <span className="ml-2 font-label text-label-md text-secondary tabular-nums">
                ({totalCount})
              </span>
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Bag / Payment Tabs */}
          <div
            className="grid grid-cols-2 gap-2 p-1 mt-4 rounded-full bg-surface-container-low shrink-0"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bag'}
              onClick={() => setActiveTab('bag')}
              className={`rounded-full py-2 font-label text-label-md transition-colors ${
                activeTab === 'bag'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Bag
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'payment'}
              onClick={() => setActiveTab('payment')}
              className={`rounded-full py-2 font-label text-label-md transition-colors ${
                activeTab === 'payment'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Payment
            </button>
          </div>

          {/* Bag Panel */}
          {activeTab === 'bag' ? (
            <div className="py-4 flex-1 overflow-y-auto flex flex-col gap-3">
              {items.length === 0 ? (
                <div className="rounded-lg bg-surface-container-low p-6 text-center flex flex-col items-center gap-3 my-auto">
                  <span
                    className="material-symbols-outlined text-[28px] text-secondary"
                    aria-hidden="true"
                  >
                    shopping_bag
                  </span>
                  <p className="font-title text-title-md text-on-surface">
                    Rachel&apos;s bag is currently empty
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Add your favourite rituals from the Atelier Edit or restore Rachel&apos;s curated trio.
                  </p>
                  <button
                    type="button"
                    onClick={onRestoreSignatureEdit}
                    className="rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-5 py-2 font-label text-label-md hover:bg-surface-variant transition-colors"
                  >
                    Restore Rachel&apos;s Trio
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center gap-4 p-3 rounded-lg bg-surface-container-low"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.shortName}
                      className="w-14 h-16 object-cover rounded-sm shrink-0 bg-surface-container"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-title-sm text-on-surface truncate">
                        {item.name}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        <span className="line-through">{formatINR(item.price)}</span> · Paid
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-6 h-6 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface text-label-sm flex items-center justify-center hover:bg-surface-variant transition-colors"
                        >
                          −
                        </button>
                        <span className="font-mono text-mono-sm text-on-surface tabular-nums min-w-[1.25rem] text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-6 h-6 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface text-label-sm flex items-center justify-center hover:bg-surface-variant transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.productId)}
                      aria-label={`Remove ${item.name}`}
                      className="text-on-surface-variant hover:text-primary p-1.5 rounded-full hover:bg-surface-variant transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                ))
              )}
            </div>
          ) : (
            /* Payment Panel */
            <div className="py-5 flex-1 overflow-y-auto flex flex-col gap-4">
              <div className="rounded-lg bg-surface-container-low p-5 flex flex-col gap-3 border border-outline-variant">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-label text-label-md uppercase tracking-wider">
                    Payment Settled
                  </span>
                </div>
                <p className="font-display text-headline-sm text-on-surface">
                  Paid by a loving boyfriend.
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Everything in this atelier is exclusively reserved and pre-settled for Rachel. No card or UPI required.
                </p>
              </div>
              <div className="rounded-lg bg-surface-container-lowest p-4 border border-outline-variant flex flex-col gap-2">
                <div className="flex items-center justify-between text-body-sm text-on-surface-variant">
                  <span>Order Total</span>
                  <span className="tabular-nums line-through">
                    {formatINR(originalTotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-body-sm text-primary">
                  <span>Covered For Rachel</span>
                  <span className="tabular-nums">100% Paid</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
                  <span className="font-title text-title-md text-on-surface">
                    Amount Due
                  </span>
                  <span className="font-title text-title-lg text-primary tabular-nums">
                    ₹0
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-outline-variant flex flex-col gap-3 shrink-0">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">
              Total Due for Rachel
            </span>
            <span className="font-title text-title-lg text-primary tabular-nums">
              ₹0 (Paid)
            </span>
          </div>
          {activeTab === 'bag' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setActiveTab('payment')}
                className="w-full rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface py-3 px-4 font-label text-label-md hover:bg-surface-container-low transition-colors"
              >
                View Payment Tab
              </button>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full rounded-full bg-primary text-on-primary py-3 px-4 font-label text-label-md hover:bg-primary-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Atelier Checkout
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full rounded-full bg-primary text-on-primary py-3.5 px-6 font-label text-label-lg hover:bg-primary-container transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Proceed to Rachel&apos;s Checkout
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
