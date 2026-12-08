import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { CheckoutView } from './components/CheckoutView';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { RitualQuizModal } from './components/RitualQuizModal';
import { StorefrontView } from './components/StorefrontView';
import { WishlistModal } from './components/WishlistModal';
import {
  FEATURED_MUSE_ITEM,
  INITIAL_STOREFRONT_BAG,
  PRODUCTS,
} from './data/catalog';
import { AppView, BagItem, CuratedSet, Product } from './types/elavera';

export function App() {
  const [view, setView] = useState<AppView>('storefront');
  const [bag, setBag] = useState<BagItem[]>(INITIAL_STOREFRONT_BAG);
  const [wishlistIds, setWishlistIds] = useState<string[]>([
    'noor-pearl-silk-duo',
    'kannauj-rose-mist',
  ]);
  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [ritualQuizOpen, setRitualQuizOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const addProductsToBag = (productsToAdd: { product: Product; variant?: string }[]) => {
    setBag((prev) => {
      const next = [...prev];
      for (const { product, variant } of productsToAdd) {
        const idx = next.findIndex((item) => item.productId === product.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        } else {
          next.push({
            productId: product.id,
            name: product.name,
            shortName: product.shortName,
            detail: variant ?? product.checkoutDetail,
            price: product.price,
            image: product.image,
            qty: 1,
          });
        }
      }
      return next;
    });
  };

  const handleAddToBag = (product: Product, selectedVariant?: string) => {
    addProductsToBag([{ product, variant: selectedVariant }]);
    showToast(`${product.name} added to Rachel's bag`);
  };

  const handleAddSetToBag = (set: CuratedSet, products: Product[]) => {
    addProductsToBag(products.map((product) => ({ product })));
    showToast(`${set.title} added to Rachel's bag`);
    setBagDrawerOpen(true);
  };

  const handleAddRitualToBag = (products: Product[]) => {
    addProductsToBag(products.map((product) => ({ product })));
    showToast("Rachel's 3-step bespoke ritual added to bag");
    setBagDrawerOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setBag((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleRestoreSignatureEdit = () => {
    const hairItem =
      PRODUCTS.find((p) => p.id === 'noor-pearl-silk-duo') ?? PRODUCTS[0];
    setBag([
      ...INITIAL_STOREFRONT_BAG,
      {
        productId: hairItem.id,
        name: hairItem.name,
        shortName: hairItem.shortName,
        detail: hairItem.checkoutDetail,
        price: hairItem.price,
        image: hairItem.image,
        qty: 1,
      },
    ]);
    showToast("Restored Rachel's curated trio");
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(
        exists ? 'Removed from saved rituals' : "Saved to Rachel's wishlist"
      );
      return next;
    });
  };

  const allProducts = [...PRODUCTS, FEATURED_MUSE_ITEM];
  const wishlistProducts = allProducts.filter((p) => wishlistIds.includes(p.id));
  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      {view === 'storefront' ? (
        <StorefrontView
          bagCount={bagCount}
          wishlistIds={wishlistIds}
          onOpenBag={() => setBagDrawerOpen(true)}
          onOpenCheckout={() => {
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            setView('checkout');
          }}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenRitualQuiz={() => setRitualQuizOpen(true)}
          onQuickViewProduct={(product) => setQuickViewProduct(product)}
          onAddToBag={(product) => handleAddToBag(product)}
          onAddSetToBag={handleAddSetToBag}
          onToggleWishlist={handleToggleWishlist}
          onShowToast={showToast}
        />
      ) : (
        <CheckoutView
          bag={bag}
          onBackToAtelier={() => {
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            setView('storefront');
          }}
          onRestoreSignatureEdit={handleRestoreSignatureEdit}
          onOrderConfirmed={() => {
            setView('storefront');
            showToast('Order confirmed — Paid by a loving boyfriend.');
          }}
        />
      )}

      <BagDrawer
        open={bagDrawerOpen}
        items={bag}
        onClose={() => setBagDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onRestoreSignatureEdit={handleRestoreSignatureEdit}
        onProceedToCheckout={() => {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          setView('checkout');
        }}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
      />

      <WishlistModal
        open={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onAddToBag={(product) => handleAddToBag(product)}
      />

      <RitualQuizModal
        open={ritualQuizOpen}
        onClose={() => setRitualQuizOpen(false)}
        onAddRitualToBag={handleAddRitualToBag}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:bottom-6 z-50 rounded-full bg-inverse-surface text-inverse-on-surface px-5 py-2.5 text-center font-label text-label-sm md:text-label-md shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}

export default App;
