import React, { useState } from 'react';
import { formatINR } from '../data/catalog';
import { BagItem } from '../types/elavera';
import { BrandLogoMark } from './BrandLogoMark';
import { ResilientImage } from './ResilientImage';

interface CheckoutViewProps {
  bag: BagItem[];
  onBackToAtelier: () => void;
  onRestoreSignatureEdit: () => void;
  onOrderConfirmed: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  bag,
  onBackToAtelier,
  onRestoreSignatureEdit,
  onOrderConfirmed,
}) => {
  const [payTab, setPayTab] = useState<'settled' | 'other'>('settled');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [giftNote, setGiftNote] = useState(
    'Elegance Begins With You — Beauty is yours. Confidence is yours.'
  );
  const [editingAddress, setEditingAddress] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState(
    '14th Road, Bandra West, Mumbai, Maharashtra 400050'
  );

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-clip">
      {/* Top Dedication Bar */}
      <div className="bg-primary text-on-primary py-1.5 md:py-2 px-4 md:px-gutter-lg text-center">
        <p className="hidden md:block font-label text-label-md tracking-wider">
          Only for Rachel · Complimentary White-Glove Express Delivery Across India
        </p>
        <p className="md:hidden font-label text-label-sm">
          Only for Rachel · Express India Delivery
        </p>
      </div>

      {/* Contextual Task-Flow Header */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        {/* Desktop Header */}
        <div className="hidden md:flex max-w-7xl mx-auto px-gutter-xl py-4 items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBackToAtelier}
            className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
            <span className="font-label text-label-md">Back to Atelier</span>
          </button>

          <button
            type="button"
            onClick={onBackToAtelier}
            className="flex items-center gap-3 shrink-0"
          >
            <BrandLogoMark size={32} />
            <span className="font-display text-headline-sm text-primary tracking-widest">
              ELAVÉRA
            </span>
          </button>

          <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-low px-4 py-1.5 border border-outline-variant shrink-0">
            <span
              className="material-symbols-outlined text-[16px] text-secondary"
              aria-hidden="true"
            >
              lock
            </span>
            <span className="font-label text-label-sm uppercase text-on-surface">
              Private Checkout
            </span>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="flex md:hidden px-4 py-3 items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToAtelier}
            aria-label="Back to Storefront"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>

          <button
            type="button"
            onClick={onBackToAtelier}
            className="flex items-center gap-2"
          >
            <BrandLogoMark size={24} />
            <span className="font-display text-title-lg text-primary tracking-widest">
              ELAVÉRA
            </span>
          </button>

          <span
            className="material-symbols-outlined text-[20px] text-secondary"
            aria-hidden="true"
          >
            lock
          </span>
        </div>
      </header>

      {/* Main Checkout Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-gutter-xl py-6 md:py-10">
        {/* Page Heading & Stepper */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 md:mb-10">
          <div>
            <span className="font-label text-label-sm md:text-label-md uppercase text-secondary tracking-widest">
              Only for Rachel
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface mt-0.5 md:mt-1">
              Atelier Checkout
            </h1>
          </div>

          {/* 3-Step Flow Indicator (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-low px-4 py-2">
              <span
                className="material-symbols-outlined text-[16px] text-primary"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-label text-label-md text-on-surface">
                1. Delivery
              </span>
            </div>
            <span
              className="material-symbols-outlined text-[16px] text-outline"
              aria-hidden="true"
            >
              chevron_right
            </span>
            <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-low px-4 py-2">
              <span
                className="material-symbols-outlined text-[16px] text-primary"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-label text-label-md text-on-surface">
                2. Gift Wrap
              </span>
            </div>
            <span
              className="material-symbols-outlined text-[16px] text-outline"
              aria-hidden="true"
            >
              chevron_right
            </span>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-md">3. Payment</span>
            </div>
          </div>
        </div>

        {/* Two-Column Checkout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-start">
          {/* Left Column: Delivery, Gift Wrap & Payment Tab */}
          <div className="lg:col-span-7 flex flex-col gap-5 md:gap-6">
            {/* Section 1: Delivery Address */}
            <section className="rounded md:rounded-lg bg-surface-container-lowest p-4 md:p-6 border border-outline-variant flex flex-col gap-3 md:gap-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 md:gap-3">
                  <span
                    className="material-symbols-outlined text-[20px] md:text-[22px] text-secondary hidden md:inline-block"
                    aria-hidden="true"
                  >
                    local_shipping
                  </span>
                  <h2 className="font-title text-title-sm md:text-title-lg text-on-surface">
                    <span className="md:hidden">Delivering to Rachel</span>
                    <span className="hidden md:inline">Delivery Details</span>
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-label text-label-sm uppercase text-secondary md:rounded-full md:bg-surface-container-low md:px-3 md:py-1">
                    <span className="md:hidden">Tomorrow</span>
                    <span className="hidden md:inline">Express India</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingAddress((v) => !v)}
                    className="font-label text-label-sm text-on-surface-variant hover:text-primary underline underline-offset-2"
                  >
                    {editingAddress ? 'Save' : 'Edit'}
                  </button>
                </div>
              </div>

              {editingAddress ? (
                <div className="rounded bg-surface-container-low p-4 flex flex-col gap-2">
                  <label
                    htmlFor="checkout-address"
                    className="font-label text-label-sm uppercase text-secondary"
                  >
                    Mumbai / India Delivery Address
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full rounded-sm bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                  />
                </div>
              ) : (
                <div className="md:rounded md:bg-surface-container-low md:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <p className="hidden md:block font-title text-title-md text-on-surface">
                      Rachel
                    </p>
                    <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                      {deliveryAddress}
                    </p>
                    <p className="hidden md:block font-body text-body-sm text-on-surface-variant">
                      Arrives Tomorrow · Hand-delivered in silk dustbag
                    </p>
                  </div>
                  <span
                    className="hidden md:inline-block material-symbols-outlined text-[20px] text-primary shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                </div>
              )}
            </section>

            {/* Section 2: Atelier Gift Presentation */}
            <section className="rounded md:rounded-lg bg-surface-container-lowest p-4 md:p-6 border border-outline-variant flex flex-col gap-2 md:gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="hidden md:inline-block material-symbols-outlined text-[22px] text-secondary"
                    aria-hidden="true"
                  >
                    redeem
                  </span>
                  <h2 className="font-title text-title-sm md:text-title-lg text-on-surface">
                    <span className="md:hidden">Porcelain Ribbon Box</span>
                    <span className="hidden md:inline">Keepsake Gift Presentation</span>
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  <span className="md:hidden font-label text-label-sm text-secondary">
                    Included
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingNote((v) => !v)}
                    className="font-label text-label-sm text-on-surface-variant hover:text-primary underline underline-offset-2"
                  >
                    {editingNote ? 'Save Note' : 'Personalise Note'}
                  </button>
                </div>
              </div>

              <div className="md:rounded md:bg-surface-container-low md:p-4 flex flex-col gap-2">
                <div className="hidden md:flex items-center justify-between">
                  <span className="font-title text-title-sm text-on-surface">
                    Porcelain &amp; Champagne Ribbon Box
                  </span>
                  <span className="font-label text-label-md text-secondary">
                    Included
                  </span>
                </div>
                {editingNote ? (
                  <textarea
                    rows={2}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    aria-label="Wax-sealed gift note"
                    className="w-full rounded-sm bg-surface-container-lowest border border-outline-variant px-3 py-2 text-body-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                ) : (
                  <p className="font-body text-body-sm text-on-surface-variant italic">
                    <span className="hidden md:inline">Wax-sealed note: </span>&ldquo;
                    {giftNote}&rdquo;
                  </p>
                )}
              </div>
            </section>

            {/* Section 3: Payment Tab (Paid by a loving boyfriend) */}
            <section className="rounded md:rounded-lg bg-primary md:bg-surface-container-lowest text-on-primary md:text-on-surface p-5 md:p-6 md:border md:border-outline-variant flex flex-col gap-3 md:gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center justify-between md:justify-start gap-3">
                  <span
                    className="hidden md:inline-block material-symbols-outlined text-[22px] text-primary"
                    aria-hidden="true"
                  >
                    verified_user
                  </span>
                  <h2 className="hidden md:block font-title text-title-lg text-on-surface">
                    Payment Tab
                  </h2>
                  <span className="md:hidden font-label text-label-sm uppercase text-secondary-container tracking-widest">
                    Payment Tab · Settled
                  </span>
                  <span
                    className="md:hidden material-symbols-outlined text-[18px] text-secondary-container"
                    aria-hidden="true"
                  >
                    favorite
                  </span>
                </div>

                {/* Payment Method Tabs (Desktop) */}
                <div
                  className="hidden md:inline-flex p-1 rounded-full bg-surface-container-low"
                  role="tablist"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={payTab === 'settled'}
                    onClick={() => setPayTab('settled')}
                    className={`rounded-full px-4 py-1.5 font-label text-label-md transition-colors ${
                      payTab === 'settled'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Settled for Rachel
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={payTab === 'other'}
                    onClick={() => setPayTab('other')}
                    className={`rounded-full px-4 py-1.5 font-label text-label-md transition-colors ${
                      payTab === 'other'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Card / UPI
                  </button>
                </div>
              </div>

              {/* Settled Panel */}
              {payTab === 'settled' ? (
                <div className="md:rounded-lg md:bg-primary md:text-on-primary md:p-6 flex flex-col gap-2.5 md:gap-3">
                  <div className="hidden md:flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-[20px] text-secondary-container"
                        aria-hidden="true"
                      >
                        favorite
                      </span>
                      <span className="font-label text-label-md uppercase tracking-widest text-secondary-container">
                        100% Pre-Paid
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-on-primary-container">
                      ELV-RCH-2026
                    </span>
                  </div>
                  <h3 className="font-display text-headline-lg-mobile md:text-headline-md text-on-primary">
                    Paid by a loving boyfriend.
                  </h3>
                  <p className="font-body text-body-sm md:text-body-md text-on-primary-container max-w-prose">
                    Everything in this order has already been taken care of exclusively for Rachel. No card, UPI, or cash on delivery is needed.
                  </p>
                </div>
              ) : (
                <div className="rounded-lg bg-surface-container-low p-5 flex flex-col gap-2 border border-outline-variant text-on-surface">
                  <p className="font-title text-title-sm text-on-surface">
                    Card &amp; UPI disabled for this account
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Rachel&apos;s atelier account is permanently marked complimentary — Paid by a loving boyfriend.
                  </p>
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5 rounded md:rounded-lg bg-surface-container-lowest p-4 md:p-6 border border-outline-variant flex flex-col gap-4 md:gap-5">
            <div className="flex items-center justify-between pb-3 md:pb-4 border-b border-outline-variant">
              <h2 className="font-title text-title-sm md:font-display md:text-headline-sm text-on-surface">
                Rachel&apos;s Bag
                <span className="md:hidden"> ({totalItems})</span>
              </h2>
              <span className="font-label text-label-sm md:text-label-md text-secondary tabular-nums">
                <span className="md:hidden">All Covered</span>
                <span className="hidden md:inline">{totalItems} Items</span>
              </span>
            </div>

            {bag.length === 0 ? (
              <div className="rounded bg-surface-container-low p-5 text-center flex flex-col items-center gap-3">
                <p className="font-title text-title-sm text-on-surface">
                  No items selected yet
                </p>
                <button
                  type="button"
                  onClick={onRestoreSignatureEdit}
                  className="rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-sm"
                >
                  Restore Rachel&apos;s Trio
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 md:gap-4">
                {bag.map((item) => (
                  <div key={item.productId} className="flex items-center gap-3 md:gap-4">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.shortName}
                      className="w-12 h-14 md:w-16 md:h-20 object-cover rounded-sm bg-surface-container-low shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-title-sm text-on-surface truncate">
                        {item.name}
                        {item.qty > 1 ? ` × ${item.qty}` : ''}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant truncate">
                        {item.detail}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                        {formatINR(item.price * item.qty)}
                      </p>
                      <p className="font-label text-label-sm text-secondary">Paid</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Totals Breakdown */}
            <div className="pt-3 md:pt-4 border-t border-outline-variant flex flex-col gap-2.5">
              <div className="hidden md:flex items-center justify-between text-body-sm text-on-surface-variant">
                <span>Atelier Subtotal</span>
                <span className="tabular-nums line-through">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="hidden md:flex items-center justify-between text-body-sm text-on-surface-variant">
                <span>White-Glove Express Delivery</span>
                <span>Complimentary</span>
              </div>
              <div className="hidden md:flex items-center justify-between text-body-sm text-secondary">
                <span>Paid by a loving boyfriend</span>
                <span className="tabular-nums">-{formatINR(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between md:pt-3 md:border-t md:border-outline-variant">
                <span className="font-title text-title-md text-on-surface">
                  Amount Due
                </span>
                <span className="font-display text-headline-lg-mobile md:text-headline-sm text-primary tabular-nums">
                  ₹0
                </span>
              </div>
            </div>

            {/* Primary Confirm Button */}
            <button
              type="button"
              disabled={bag.length === 0}
              onClick={() => setConfirmOpen(true)}
              className="w-full rounded-full bg-primary text-on-primary py-3.5 px-6 font-label text-label-lg transition-colors hover:bg-primary-container disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Complete Rachel&apos;s Order
            </button>

            <p className="hidden md:block font-body text-body-sm text-on-surface-variant text-center">
              Elegance Begins With You · Beauty is yours. Confidence is yours.
            </p>
          </aside>
        </div>
      </main>

      {/* Order Confirmation Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <div
            className="fixed inset-0 bg-scrim/50"
            onClick={() => setConfirmOpen(false)}
          />
          <div className="relative z-10 max-w-md w-full rounded-lg md:rounded-xl bg-surface p-6 md:p-8 border border-outline-variant flex flex-col items-center text-center gap-3 md:gap-4 shadow-2xl">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[20px] md:text-[24px]"
                aria-hidden="true"
              >
                favorite
              </span>
            </div>
            <span className="font-label text-label-sm md:text-label-md uppercase text-secondary tracking-widest">
              Only for Rachel
            </span>
            <h2
              id="confirm-title"
              className="font-display text-headline-lg-mobile md:text-headline-md text-on-surface"
            >
              Order Confirmed
            </h2>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
              Your ELAVÉRA keepsake box is being prepared for Mumbai express dispatch.
            </p>
            <div className="w-full rounded bg-surface-container-low p-3">
              <p className="font-title text-title-sm text-primary">
                Paid by a loving boyfriend.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setConfirmOpen(false);
                onOrderConfirmed();
              }}
              className="w-full rounded-full bg-primary text-on-primary py-3 font-label text-label-md hover:bg-primary-container transition-colors"
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
