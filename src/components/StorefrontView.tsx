import React, { useMemo, useState } from 'react';
import {
  BOTANICAL_INGREDIENTS,
  CURATED_SETS,
  DEPARTMENTS,
  EDITORIAL_ATELIER_BANNER,
  FEATURED_MUSE_ITEM,
  HERO_EDITORIAL_IMAGE,
  MUSE_TESTIMONIALS,
  PRODUCTS,
  formatINR,
} from '../data/catalog';
import { CategoryFilter, CuratedSet, Product, SortOption } from '../types/elavera';
import { BrandLogoMark } from './BrandLogoMark';
import { ResilientImage } from './ResilientImage';

interface StorefrontViewProps {
  bagCount: number;
  wishlistIds: string[];
  onOpenBag: () => void;
  onOpenCheckout: () => void;
  onOpenWishlist: () => void;
  onOpenRitualQuiz: () => void;
  onQuickViewProduct: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onAddSetToBag: (set: CuratedSet, products: Product[]) => void;
  onToggleWishlist: (productId: string) => void;
  onShowToast: (message: string) => void;
}

const FILTER_OPTIONS: { value: CategoryFilter; mobileLabel?: string }[] = [
  { value: 'All' },
  { value: 'Makeup' },
  { value: 'Skincare' },
  { value: 'Haircare' },
  { value: 'Hair Accessories', mobileLabel: 'Accessories' },
];

export const StorefrontView: React.FC<StorefrontViewProps> = ({
  bagCount,
  wishlistIds,
  onOpenBag,
  onOpenCheckout,
  onOpenWishlist,
  onOpenRitualQuiz,
  onQuickViewProduct,
  onAddToBag,
  onAddSetToBag,
  onToggleWishlist,
  onShowToast,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: PRODUCTS.length,
      Makeup: 0,
      Skincare: 0,
      Haircare: 0,
      'Hair Accessories': 0,
    };
    for (const p of PRODUCTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.story.toLowerCase().includes(query)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...list].sort(
        (a, b) => parseFloat(b.rating) - parseFloat(a.rating) || b.reviewsCount - a.reviewsCount
      );
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDepartment = (category: CategoryFilter) => {
    setSelectedCategory(category);
    setMobileMenuOpen(false);
    scrollToSection('bestsellers');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToSection('bestsellers');
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterEmail('');
    onShowToast('Welcome to the ELAVÉRA Atelier.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface overflow-x-clip">
      {/* Top Announcement Bar */}
      <div className="bg-primary text-on-primary py-1.5 md:py-2 px-4 md:px-gutter-lg text-center">
        <p className="hidden md:block font-label text-label-md tracking-wider">
          Curated Exclusively for Rachel · Complimentary Pan-India Express Delivery
        </p>
        <p className="md:hidden font-label text-label-sm">
          Only for Rachel · Free Pan-India Express Delivery
        </p>
      </div>

      {/* Sticky Flagship Header with Always-Visible Navigation Bar */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-3 flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Mobile Menu Button + Brand Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                menu
              </span>
            </button>
            <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
              <BrandLogoMark size={32} />
              <div className="flex flex-col">
                <span className="font-display text-title-lg sm:text-headline-sm text-primary tracking-widest leading-none">
                  ELAVÉRA
                </span>
                <span className="hidden sm:block font-label text-[10px] uppercase text-secondary tracking-widest mt-0.5">
                  Only for Rachel
                </span>
              </div>
            </a>
          </div>

          {/* Center: Always-Visible Desktop & Tablet Navigation Bar */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-4 lg:gap-6 shrink-0"
          >
            <button
              type="button"
              onClick={() => handleSelectDepartment('Makeup')}
              className="font-label text-label-md text-on-surface hover:text-secondary hover:underline underline-offset-4 transition-colors shrink-0 whitespace-nowrap"
            >
              Makeup
            </button>
            <button
              type="button"
              onClick={() => handleSelectDepartment('Skincare')}
              className="font-label text-label-md text-on-surface hover:text-secondary hover:underline underline-offset-4 transition-colors shrink-0 whitespace-nowrap"
            >
              Skincare
            </button>
            <button
              type="button"
              onClick={() => handleSelectDepartment('Haircare')}
              className="font-label text-label-md text-on-surface hover:text-secondary hover:underline underline-offset-4 transition-colors shrink-0 whitespace-nowrap"
            >
              Haircare
            </button>
            <button
              type="button"
              onClick={() => handleSelectDepartment('Hair Accessories')}
              className="font-label text-label-md text-on-surface hover:text-secondary hover:underline underline-offset-4 transition-colors shrink-0 whitespace-nowrap"
            >
              Accessories
            </button>
            <a
              href="#sets"
              className="font-label text-label-md text-on-surface hover:text-secondary hover:underline underline-offset-4 transition-colors shrink-0 whitespace-nowrap"
            >
              Gift Sets
            </a>
            <a
              href="#story"
              className="hidden lg:inline-block font-label text-label-md text-on-surface hover:text-secondary hover:underline underline-offset-4 transition-colors shrink-0 whitespace-nowrap"
            >
              Our Story
            </a>
          </nav>

          {/* Right: Search, Wishlist & Bag */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <form
              role="search"
              onSubmit={handleSearchSubmit}
              className="hidden xl:flex items-center w-52 rounded-full bg-surface-container-low px-3.5 py-2 border border-outline-variant focus-within:border-primary transition-colors"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search ELAVÉRA"
                placeholder="Search kajal, serums..."
                className="w-full bg-transparent border-none p-0 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="inline-flex items-center justify-center text-on-surface-variant hover:text-primary ml-1.5"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  search
                </span>
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                scrollToSection('bestsellers');
                const input = document.getElementById('catalog-search-inline');
                input?.focus();
              }}
              aria-label="Search catalog"
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant transition-colors hover:bg-surface-variant shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                search
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistIds.length} saved)`}
              className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant transition-colors hover:bg-surface-variant shrink-0"
            >
              <span
                className={`material-symbols-outlined text-[18px] sm:text-[20px] ${
                  wishlistIds.length > 0 ? 'filled text-secondary' : ''
                }`}
                aria-hidden="true"
              >
                favorite
              </span>
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-on-primary text-[10px] font-label flex items-center justify-center tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-primary text-on-primary px-3.5 sm:px-5 py-2 sm:py-2.5 font-label text-label-sm sm:text-label-md transition-colors hover:bg-primary-container shrink-0 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px] sm:text-[18px]" aria-hidden="true">
                shopping_bag
              </span>
              <span>
                Bag (<span className="tabular-nums">{bagCount}</span>)
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Navigation Strip (< md) */}
        <nav
          aria-label="Mobile sections"
          className="flex md:hidden items-center gap-5 px-4 py-2 border-t border-outline-variant/60 overflow-x-auto bg-surface"
        >
          <button
            type="button"
            onClick={() => handleSelectDepartment('All')}
            className="font-label text-label-sm uppercase text-on-surface whitespace-nowrap shrink-0"
          >
            Shop All
          </button>
          <button
            type="button"
            onClick={() => handleSelectDepartment('Makeup')}
            className="font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap shrink-0"
          >
            Makeup
          </button>
          <button
            type="button"
            onClick={() => handleSelectDepartment('Skincare')}
            className="font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap shrink-0"
          >
            Skincare
          </button>
          <button
            type="button"
            onClick={() => handleSelectDepartment('Haircare')}
            className="font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap shrink-0"
          >
            Haircare
          </button>
          <button
            type="button"
            onClick={() => handleSelectDepartment('Hair Accessories')}
            className="font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap shrink-0"
          >
            Accessories
          </button>
          <a
            href="#sets"
            className="font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap shrink-0"
          >
            Gift Sets
          </a>
          <a
            href="#story"
            className="font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap shrink-0"
          >
            Story
          </a>
        </nav>
      </header>

      <main id="top" className="flex-1">
        {/* 1. Compact, Balanced Above-the-Fold Hero Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl pt-5 pb-8 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-10 items-center">
            {/* Editorial Copy (Always First) */}
            <div className="md:col-span-6 lg:col-span-6 flex flex-col gap-3 lg:gap-5 min-w-0">
              <span className="font-label text-label-sm lg:text-label-md uppercase text-secondary tracking-widest">
                Beauty Is Yours · Confidence Is Yours
              </span>
              <h1 className="font-display text-display-lg-mobile sm:text-display-md lg:text-display-lg text-on-surface text-balance">
                Elegance Begins With You.
              </h1>
              <p className="font-body text-body-sm sm:text-body-md lg:text-body-lg text-on-surface-variant max-w-prose text-pretty">
                ELAVÉRA celebrates the quiet power of being true to yourself. Crafted in India for luminous skin, expressive makeup, botanical haircare, and 22-momme mulberry silk hair accessories.
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                <a
                  href="#bestsellers"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 sm:px-7 py-2.5 sm:py-3.5 font-label text-label-sm sm:text-label-md lg:text-label-lg transition-colors hover:bg-primary-container whitespace-nowrap"
                >
                  <span>Explore 20 Creations</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenRitualQuiz}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-4 sm:px-7 py-2.5 sm:py-3.5 font-label text-label-sm sm:text-label-md lg:text-label-lg transition-colors hover:bg-surface-container-low whitespace-nowrap"
                >
                  <span>Find Your Ritual</span>
                </button>
              </div>

              {/* Editorial Pillars */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 lg:pt-5 border-t border-outline-variant max-w-xl">
                <div>
                  <p className="font-title text-title-sm sm:text-title-md text-on-surface tabular-nums">
                    100% Vegan
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Clean Indian botanicals
                  </p>
                </div>
                <div>
                  <p className="font-title text-title-sm sm:text-title-md text-on-surface tabular-nums">
                    24 Shades
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Undertone matched
                  </p>
                </div>
                <div>
                  <p className="font-title text-title-sm sm:text-title-md text-on-surface tabular-nums">
                    48h Express
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Pan-India delivery
                  </p>
                </div>
              </div>
            </div>

            {/* Framed Still-Life Campaign Visual (Bounded 4:3, Never Full-Screen) */}
            <div className="md:col-span-6 lg:col-span-6">
              <div
                onClick={() => onQuickViewProduct(FEATURED_MUSE_ITEM)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onQuickViewProduct(FEATURED_MUSE_ITEM);
                  }
                }}
                className="relative rounded-xl overflow-hidden bg-surface-container-low cursor-pointer group border border-outline-variant/70"
              >
                <ResilientImage
                  src={HERO_EDITORIAL_IMAGE}
                  alt={FEATURED_MUSE_ITEM.alt}
                  fallbackLabel="Featured Muse Edit"
                  className="w-full aspect-[4/3] max-h-[240px] sm:max-h-[340px] lg:max-h-[420px] object-cover lg:transition-transform lg:duration-500 lg:group-hover:scale-[1.02]"
                />
                <div className="p-3.5 sm:p-4 lg:p-5 bg-surface-container-lowest border-t border-outline-variant flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="font-label text-label-sm uppercase text-secondary block">
                      Featured Muse Edit
                    </span>
                    <p className="font-title text-title-sm lg:text-title-md text-on-surface truncate">
                      {FEATURED_MUSE_ITEM.name}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-title text-title-sm text-primary tabular-nums block">
                      {formatINR(FEATURED_MUSE_ITEM.price)}
                    </span>
                    <span className="font-label text-[10px] uppercase text-secondary">
                      View Edit
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Curated Departments */}
        <section id="categories" className="scroll-mt-24 bg-surface-container-low py-9 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5 lg:mb-10">
              <div>
                <span className="font-label text-label-sm lg:text-label-md uppercase text-secondary">
                  Curated Departments
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">
                  Everything You Adore, Thoughtfully Crafted
                </h2>
              </div>
              <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-md">
                Dedicated ateliers for every ritual—from weightless velvet lipsticks to pure mulberry silk hair accessories.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 lg:gap-6 items-stretch">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.category}
                  type="button"
                  onClick={() => handleSelectDepartment(dept.category)}
                  className="group text-left flex flex-col h-full rounded-lg bg-surface-container-lowest p-2.5 sm:p-4 gap-2.5 lg:gap-4 border border-outline-variant/50 transition-colors hover:border-outline hover:bg-surface-container min-w-0"
                >
                  <div className="aspect-[4/3] w-full shrink-0 rounded-sm lg:rounded overflow-hidden bg-surface-container-low">
                    <ResilientImage
                      src={dept.image}
                      alt={dept.alt}
                      fallbackLabel={dept.title}
                      className="w-full h-full object-cover lg:transition-transform lg:duration-300 lg:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-end justify-between gap-2 mt-auto w-full">
                    <div>
                      <span className="font-label text-[10px] uppercase text-secondary tracking-wider block">
                        {dept.countLabel}
                      </span>
                      <h3 className="font-title text-title-sm sm:text-title-md lg:text-title-lg text-on-surface mt-0.5">
                        <span className="sm:hidden">{dept.mobileTitle}</span>
                        <span className="hidden sm:inline">{dept.title}</span>
                      </h3>
                      <p className="hidden sm:block font-body text-body-sm text-on-surface-variant mt-0.5">
                        {dept.subtitle}
                      </p>
                    </div>
                    <span
                      className="material-symbols-outlined text-[18px] lg:text-[22px] text-primary transition-transform group-hover:translate-x-1 shrink-0"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Full Product Showcase (20 Creations) */}
        <section
          id="bestsellers"
          className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-9 lg:py-16"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5 lg:mb-10">
            <div>
              <span className="font-label text-label-sm lg:text-label-md uppercase text-secondary">
                The Atelier Edit
              </span>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface mt-1">
                Most Loved Across India
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
              {/* Filter Chips (Wrapped cleanly, zero sideways scroll drift) */}
              <div
                className="flex flex-wrap items-center gap-1.5 sm:gap-2"
                role="group"
                aria-label="Filter creations by category"
              >
                {FILTER_OPTIONS.map((opt) => {
                  const active = selectedCategory === opt.value;
                  const count = categoryCounts[opt.value];
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setSelectedCategory(opt.value)}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full px-3 sm:px-4 py-1.5 lg:py-2 font-label text-label-sm sm:text-label-md transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-variant'
                      }`}
                    >
                      {opt.mobileLabel ? (
                        <>
                          <span className="sm:hidden">
                            {opt.mobileLabel} ({count})
                          </span>
                          <span className="hidden sm:inline">
                            {opt.value} ({count})
                          </span>
                        </>
                      ) : (
                        `${opt.value} (${count})`
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Inline Search (<xl) + Sort Control */}
              <div className="flex items-center gap-2 w-full sm:w-auto min-w-0">
                <div className="xl:hidden flex items-center rounded-full bg-surface-container-low border border-outline-variant px-3 py-1.5 flex-1 min-w-0 sm:flex-initial sm:w-44 focus-within:border-primary transition-colors">
                  <span
                    className="material-symbols-outlined text-[16px] text-on-surface-variant mr-1.5 shrink-0"
                    aria-hidden="true"
                  >
                    search
                  </span>
                  <input
                    id="catalog-search-inline"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Filter creations by keyword"
                    placeholder="Search..."
                    className="w-full min-w-0 bg-transparent border-none p-0 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
                  />
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <label
                    htmlFor="catalog-sort"
                    className="hidden sm:inline font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap"
                  >
                    Sort:
                  </label>
                  <select
                    id="catalog-sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="rounded-full bg-surface-container-low border border-outline-variant px-3 py-1.5 font-label text-label-sm text-on-surface focus:border-primary focus:outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="rating">Top Rated</option>
                    <option value="price-asc">Price: Low–High</option>
                    <option value="price-desc">Price: High–Low</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {searchQuery.trim() && (
            <div className="mb-5 flex items-center justify-between gap-4 rounded-lg bg-surface-container-low px-4 py-2.5 border border-outline-variant">
              <p className="font-body text-body-sm text-on-surface-variant truncate">
                Showing results for &ldquo;{searchQuery.trim()}&rdquo; ({filteredProducts.length})
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="font-label text-label-sm text-primary underline underline-offset-2 shrink-0"
              >
                Clear search
              </button>
            </div>
          )}

          {/* Responsive Product Grid (2-col locked on mobile, 3-col tablet, 4-col desktop) */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-lg bg-surface-container-low p-8 sm:p-10 text-center flex flex-col items-center gap-3">
              <p className="font-display text-headline-sm text-on-surface">
                No creations matched your search
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                Try clearing your search or switching back to all ELAVÉRA departments.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-label-md"
              >
                Show All {PRODUCTS.length} Creations
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5 lg:gap-6 items-stretch">
              {filteredProducts.map((product) => {
                const wishlisted = wishlistIds.includes(product.id);
                return (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between rounded-lg bg-surface-container-lowest p-2.5 sm:p-4 gap-2.5 sm:gap-3.5 border border-outline-variant/50 lg:transition-colors hover:border-outline min-w-0"
                  >
                    <div className="flex flex-col gap-2 sm:gap-3 min-w-0">
                      <div className="relative aspect-[3/4] w-full rounded overflow-hidden bg-surface-container-low group">
                        <button
                          type="button"
                          onClick={() => onQuickViewProduct(product)}
                          aria-label={`View details for ${product.name}`}
                          className="w-full h-full block text-left"
                        >
                          <ResilientImage
                            src={product.image}
                            alt={product.alt}
                            fallbackLabel={product.category}
                            className="w-full h-full object-cover lg:transition-transform lg:duration-300 lg:group-hover:scale-105"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label={
                            wishlisted
                              ? `Remove ${product.name} from wishlist`
                              : `Save ${product.name} to wishlist`
                          }
                          className="absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-surface-container-lowest/90 border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-variant transition-colors"
                        >
                          <span
                            className={`material-symbols-outlined text-[15px] sm:text-[16px] ${
                              wishlisted ? 'filled text-secondary' : ''
                            }`}
                            aria-hidden="true"
                          >
                            favorite
                          </span>
                        </button>
                      </div>

                      <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0">
                        <div className="flex items-center justify-between gap-1.5 text-[10px] sm:text-label-sm uppercase font-label">
                          <span className="text-secondary truncate">
                            {product.category === 'Hair Accessories'
                              ? 'Accessories'
                              : product.category}
                          </span>
                          {product.badge && (
                            <span className="hidden sm:inline text-on-surface-variant shrink-0">
                              {product.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-title text-title-sm sm:text-title-md text-on-surface leading-snug line-clamp-1">
                          <button
                            type="button"
                            onClick={() => onQuickViewProduct(product)}
                            className="text-left hover:text-secondary transition-colors w-full truncate"
                          >
                            <span className="sm:hidden">{product.shortName}</span>
                            <span className="hidden sm:inline">{product.name}</span>
                          </button>
                        </h3>
                        <p className="font-body text-[11px] sm:text-body-sm text-on-surface-variant line-clamp-1">
                          {product.subtitle}
                        </p>

                        {product.swatches && product.swatches.length > 0 && (
                          <div className="flex items-center gap-1.5 pt-1">
                            {product.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border border-outline-variant shrink-0"
                                style={{ backgroundColor: hex }}
                                aria-hidden="true"
                              />
                            ))}
                            <span className="font-body text-[10px] sm:text-[11px] text-on-surface-variant ml-0.5 truncate">
                              {product.swatches.length} shades
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <footer className="flex flex-col gap-2 sm:gap-2.5 pt-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-title text-title-sm text-on-surface tabular-nums">
                          {formatINR(product.price)}
                        </span>
                        <span className="font-mono text-[11px] sm:text-mono-sm text-on-surface-variant shrink-0">
                          {product.rating} ★
                          <span className="hidden sm:inline"> ({product.reviewsCount})</span>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddToBag(product)}
                        className="w-full rounded-full bg-primary text-on-primary py-2 sm:py-2.5 px-3 sm:px-4 font-label text-label-sm sm:text-label-md transition-colors hover:bg-primary-container whitespace-nowrap"
                      >
                        Add to Bag
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 4. Curated Gift Sets & Keepsake Trousseau */}
        <section id="sets" className="scroll-mt-24 bg-surface-container-low py-9 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 lg:mb-10">
              <div>
                <span className="font-label text-label-sm lg:text-label-md uppercase text-secondary">
                  Keepsake Gift Sets
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface mt-1">
                  Curated Trousseau Rituals
                </h2>
              </div>
              <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant max-w-md">
                Three-step signature pairings presented in our porcelain &amp; champagne ribbon box—complimentary for Rachel.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
              {CURATED_SETS.map((set) => {
                const setProducts = set.productIds
                  .map((id) => PRODUCTS.find((p) => p.id === id))
                  .filter((p): p is Product => Boolean(p));
                const setValue = setProducts.reduce((sum, p) => sum + p.price, 0);

                return (
                  <article
                    key={set.id}
                    className="rounded-xl bg-surface-container-lowest p-4 sm:p-6 border border-outline-variant flex flex-col justify-between gap-4 sm:gap-5 min-w-0"
                  >
                    <div className="flex flex-col gap-4">
                      <div>
                        <span className="font-label text-label-sm uppercase text-secondary tracking-wider">
                          {set.kicker}
                        </span>
                        <h3 className="font-display text-headline-sm text-on-surface mt-1">
                          {set.title}
                        </h3>
                        <p className="font-body text-body-sm text-on-surface-variant mt-2">
                          {set.description}
                        </p>
                      </div>

                      {/* 3 Included Creations Preview */}
                      <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-variant">
                        {setProducts.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onQuickViewProduct(item)}
                            className="flex items-center gap-3 text-left group rounded-sm p-1.5 -mx-1.5 hover:bg-surface-container-low transition-colors"
                          >
                            <ResilientImage
                              src={item.image}
                              alt={item.alt}
                              fallbackLabel={item.category}
                              className="w-11 h-14 object-cover rounded-sm shrink-0 bg-surface-container-low"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="font-title text-title-sm text-on-surface truncate group-hover:text-secondary transition-colors">
                                {item.name}
                              </p>
                              <p className="font-body text-body-sm text-on-surface-variant truncate">
                                {item.subtitle}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant">
                      <div className="flex items-baseline justify-between">
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {set.packagingNote}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                          Value {formatINR(setValue)}
                        </span>
                        <span className="font-title text-title-sm text-secondary">
                          ₹0 · Covered for Rachel
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddSetToBag(set, setProducts)}
                        className="w-full rounded-full bg-primary text-on-primary py-3 px-5 font-label text-label-md hover:bg-primary-container transition-colors"
                      >
                        Add Complete Set to Bag
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Botanical Craftsmanship & Atelier Lookbook */}
        <section
          id="ingredients"
          className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-9 lg:py-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant">
                <ResilientImage
                  src={EDITORIAL_ATELIER_BANNER}
                  alt="ELAVÉRA Indian atelier vanity table with saffron serum, porcelain keepsake box, velvet lipstick, and pearl hair pin"
                  fallbackLabel="ELAVÉRA Botanical Atelier"
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-5">
              <div>
                <span className="font-label text-label-sm lg:text-label-md uppercase text-secondary">
                  Indian Botanical Provenance
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-headline-lg text-on-surface mt-1">
                  Harvested at Dawn, Formulated Without Compromise
                </h2>
              </div>

              <div className="divide-y divide-outline-variant border-y border-outline-variant">
                {BOTANICAL_INGREDIENTS.map((ing) => (
                  <div key={ing.index} className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
                    <span className="font-mono text-mono-sm text-secondary shrink-0">
                      {ing.index}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-title text-title-md text-on-surface">
                          {ing.name}
                        </h3>
                        <span className="font-body text-body-sm text-secondary">
                          {ing.origin}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant mt-1">
                        {ing.benefit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. The Name & Philosophy + Muse Reviews */}
        <section id="story" className="scroll-mt-24 bg-surface-container-low py-9 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl flex flex-col gap-6 lg:gap-12">
            {/* ELA & VÉRA Story Card */}
            <div className="rounded-xl bg-surface-container-lowest p-5 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center border border-outline-variant/60">
              <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4">
                <span className="font-label text-label-sm lg:text-label-md uppercase text-secondary">
                  The Name &amp; Philosophy
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  Every woman is beautiful in her own way.
                </h2>
                <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant text-pretty">
                  ELAVÉRA believes that beauty isn&apos;t about looking like someone else. It&apos;s about expressing who you are—whether through a swipe of velvet lipstick, luminous skincare, or a silk hair pin.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-6">
                <div className="rounded-lg bg-surface-container-low p-4 sm:p-6 flex flex-col gap-2 sm:gap-3">
                  <span className="font-display text-headline-lg text-primary">ELA</span>
                  <h3 className="font-title text-title-md text-on-surface">
                    Elegance &amp; Femininity
                  </h3>
                  <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant">
                    Inspired by effortless grace, refined textures, and timeless Indian poise that feels natural from morning rituals to festive evenings.
                  </p>
                </div>
                <div className="rounded-lg bg-surface-container-low p-4 sm:p-6 flex flex-col gap-2 sm:gap-3">
                  <span className="font-display text-headline-lg text-secondary">
                    VÉRA
                  </span>
                  <h3 className="font-title text-title-md text-on-surface">
                    Truth &amp; Authenticity
                  </h3>
                  <p className="font-body text-body-sm sm:text-body-md text-on-surface-variant">
                    Rooted in being true to yourself—honest formulations, skin-loving botanicals, and shades crafted to celebrate your real undertone.
                  </p>
                </div>
              </div>
            </div>

            {/* Muse Notes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {MUSE_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.name}
                  className="rounded-lg bg-surface-container-lowest p-4 sm:p-6 border border-outline-variant/60 flex flex-col justify-between gap-4 sm:gap-5"
                >
                  <p className="font-body text-body-sm sm:text-body-md text-on-surface italic leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                    <div>
                      <p className="font-title text-title-sm text-on-surface">
                        {item.name}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {item.city} · {item.ritualUsed}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Ritual & Shade Finder Banner */}
        <section id="ritual" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl py-9 lg:py-16">
          <div className="rounded-xl bg-primary text-on-primary p-5 sm:p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 lg:gap-8">
            <div className="flex flex-col gap-2.5 lg:gap-3 max-w-2xl">
              <span className="font-label text-label-sm lg:text-label-md uppercase text-secondary-container">
                Personalised Atelier Concierge
              </span>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-primary text-balance">
                Discover your signature skin, hair &amp; shade ritual in 60 seconds.
              </h2>
              <p className="font-body text-body-md text-on-primary-container">
                Tailored for Indian humidity, monsoon haircare, and warm-to-deep undertones.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRitualQuiz}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest text-primary px-7 py-3.5 font-label text-label-md lg:text-label-lg shrink-0 transition-colors hover:bg-surface-variant whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span>Start Ritual Quiz</span>
            </button>
          </div>
        </section>
      </main>

      {/* Luxury Multi-Column Flagship Footer */}
      <footer className="bg-surface-container-low border-t border-outline-variant py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <BrandLogoMark size={28} />
              <span className="font-display text-headline-sm lg:text-headline-md text-primary tracking-widest">
                ELAVÉRA
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant max-w-sm">
              Elegance Begins With You. Beauty is yours. Confidence is yours.
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Bandra West, Mumbai · Khan Market, New Delhi · Indiranagar, Bengaluru
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2.5">
            <h3 className="font-label text-label-md uppercase text-on-surface mb-1">
              Departments
            </h3>
            <button
              type="button"
              onClick={() => handleSelectDepartment('Makeup')}
              className="text-left font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              Makeup
            </button>
            <button
              type="button"
              onClick={() => handleSelectDepartment('Skincare')}
              className="text-left font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              Skincare
            </button>
            <button
              type="button"
              onClick={() => handleSelectDepartment('Haircare')}
              className="text-left font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              Haircare
            </button>
            <button
              type="button"
              onClick={() => handleSelectDepartment('Hair Accessories')}
              className="text-left font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              Hair Accessories
            </button>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2.5">
            <h3 className="font-label text-label-md uppercase text-on-surface mb-1">
              Atelier Care
            </h3>
            <a
              href="#sets"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              Trousseau Gift Sets
            </a>
            <a
              href="#ingredients"
              className="font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              Botanical Sourcing
            </a>
            <button
              type="button"
              onClick={onOpenRitualQuiz}
              className="text-left font-body text-body-sm text-on-surface-variant hover:text-primary"
            >
              Shade Concierge
            </button>
            <button
              type="button"
              onClick={onOpenCheckout}
              className="text-left font-body text-body-sm text-secondary hover:text-primary font-medium"
            >
              Rachel&apos;s Checkout
            </button>
          </div>

          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-md uppercase text-on-surface">
              Join the Atelier
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              Receive early access to festive edits and private India launches.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-2 max-w-md">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address"
                className="w-full rounded-full bg-surface-container-lowest border border-outline-variant px-4 py-2.5 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                className="rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-md shrink-0 hover:bg-primary-container transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </footer>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-scrim/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-surface p-6 flex flex-col gap-6 shadow-2xl border-r border-outline-variant overflow-y-auto">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <div className="flex items-center gap-2">
                <BrandLogoMark size={26} />
                <span className="font-display text-headline-sm text-primary tracking-widest">
                  ELAVÉRA
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1 rounded-full hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center rounded-full bg-surface-container-low px-3.5 py-2 border border-outline-variant"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search ELAVÉRA"
                placeholder="Search kajal, serums..."
                className="w-full bg-transparent border-none p-0 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
              />
              <button type="submit" aria-label="Submit search" className="ml-2">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  search
                </span>
              </button>
            </form>

            <nav className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => handleSelectDepartment('All')}
                className="text-left font-title text-title-md text-on-surface"
              >
                All Creations ({PRODUCTS.length})
              </button>
              <button
                type="button"
                onClick={() => handleSelectDepartment('Makeup')}
                className="text-left font-title text-title-md text-on-surface"
              >
                Makeup
              </button>
              <button
                type="button"
                onClick={() => handleSelectDepartment('Skincare')}
                className="text-left font-title text-title-md text-on-surface"
              >
                Skincare
              </button>
              <button
                type="button"
                onClick={() => handleSelectDepartment('Haircare')}
                className="text-left font-title text-title-md text-on-surface"
              >
                Haircare
              </button>
              <button
                type="button"
                onClick={() => handleSelectDepartment('Hair Accessories')}
                className="text-left font-title text-title-md text-on-surface"
              >
                Hair Accessories
              </button>
              <a
                href="#sets"
                onClick={() => setMobileMenuOpen(false)}
                className="font-title text-title-md text-on-surface"
              >
                Trousseau Gift Sets
              </a>
              <a
                href="#ingredients"
                onClick={() => setMobileMenuOpen(false)}
                className="font-title text-title-md text-on-surface"
              >
                Botanical Sourcing
              </a>
              <a
                href="#story"
                onClick={() => setMobileMenuOpen(false)}
                className="font-title text-title-md text-on-surface"
              >
                Our Story
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRitualQuiz();
                }}
                className="text-left font-title text-title-md text-on-surface"
              >
                Ritual Finder
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCheckout();
                }}
                className="text-left font-title text-title-md text-secondary pt-3 border-t border-outline-variant"
              >
                Rachel&apos;s Atelier Checkout
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};
