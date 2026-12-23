/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CartItem,
  CategorySlug,
  FilterState,
  OrderRecord,
  ProductSize,
  ProfileData,
  ViewId,
} from './types';
import {
  DEFAULT_PRODUCT_ID,
  INITIAL_WISHLIST_IDS,
  PRODUCTS,
} from './data/catalog';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { MenuDrawer } from './components/MenuDrawer';
import { CartDrawer } from './components/CartDrawer';
import { FilterDrawer } from './components/FilterDrawer';
import { SizeGuideModal } from './components/SizeGuideModal';
import { HomeView } from './views/HomeView';
import { CollectionView } from './views/CollectionView';
import { ProductDetailView } from './views/ProductDetailView';
import { WishlistView } from './views/WishlistView';
import { ProfileView } from './views/ProfileView';

const STORAGE_KEYS = {
  wishlist: 'lumiere_wishlist_v1',
  cart: 'lumiere_cart_v1',
  orders: 'lumiere_orders_v1',
  profile: 'lumiere_profile_v1',
};

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  size: 'ALL',
  color: 'ALL',
  fabric: 'ALL',
  sortBy: 'editorial',
};

const DEFAULT_PROFILE: ProfileData = {
  fullName: 'Claire Moreau',
  email: 'claire.moreau@lumiere.studio',
  phone: '+33 1 42 68 55 00',
  city: 'Paris',
  address: '24 Rue de Turenne',
  postalCode: '75003',
  preferredSize: 'S',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(DEFAULT_PRODUCT_ID);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, INITIAL_WISHLIST_IDS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );
  const [profile, setProfile] = useState<ProfileData>(() =>
    readStorage<ProfileData>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Close overlays on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsCartOpen(false);
        setIsFilterOpen(false);
        setIsSizeGuideOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2200);
  };

  const navigateTo = (view: ViewId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProduct = (productId: string) => {
    setSelectedProductId(productId);
    setActiveView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectCategory = (category: CategorySlug) => {
    setFilters((prev) => ({ ...prev, category }));
    setActiveView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to wishlist`);
      return [productId, ...prev];
    });
  };

  const removeFromWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    if (product) showToast(`Removed ${product.name} from wishlist`);
  };

  const addToBag = (productId: string, size: ProductSize) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.size === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { productId, size, quantity: 1 }];
    });
    if (product) showToast(`Added ${product.name} to bag`);
  };

  const moveFromWishlistToBag = (productId: string, size: ProductSize) => {
    addToBag(productId, size);
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    setIsCartOpen(true);
  };

  const updateCartQty = (productId: string, size: ProductSize, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: ProductSize) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size))
    );
  };

  const handleCompleteOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    showToast(`Order ${order.id} confirmed`);
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (filters.category !== 'all') {
      list = list.filter((p) => p.category === filters.category);
    }
    if (filters.size !== 'ALL') {
      list = list.filter((p) => p.sizes.includes(filters.size as ProductSize));
    }
    if (filters.color !== 'ALL') {
      list = list.filter((p) => p.color === filters.color);
    }
    if (filters.fabric !== 'ALL') {
      list = list.filter((p) => p.fabric === filters.fabric);
    }

    if (filters.sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [filters]);

  const wishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter(Boolean) as typeof PRODUCTS,
    [wishlistIds]
  );

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId]
  );

  const relatedProducts = useMemo(() => {
    const ids = selectedProduct.relatedIds ?? [];
    const mapped = ids
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean) as typeof PRODUCTS;
    if (mapped.length >= 3) return mapped;
    const filler = PRODUCTS.filter(
      (p) => p.id !== selectedProduct.id && !ids.includes(p.id)
    ).slice(0, 3 - mapped.length);
    return [...mapped, ...filler];
  }, [selectedProduct]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  return (
    <div className="min-h-dvh bg-surface text-on-surface font-body">
      <TopAppBar
        activeView={activeView}
        cartCount={cartCount}
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onGoHome={() => navigateTo('home')}
      />

      <main>
        {activeView === 'home' && (
          <HomeView
            onShopLook={openProduct}
            onViewCollection={(category) => selectCategory(category ?? 'all')}
          />
        )}

        {activeView === 'collection' && (
          <CollectionView
            products={filteredProducts}
            wishlistIds={wishlistIds}
            filters={filters}
            onToggleWishlist={toggleWishlist}
            onOpenProduct={openProduct}
            onOpenFilters={() => setIsFilterOpen(true)}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          />
        )}

        {activeView === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            relatedProducts={relatedProducts}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            onToggleWishlist={toggleWishlist}
            onAddToBag={addToBag}
            onOpenProduct={openProduct}
            onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
            onBackToCollection={() => navigateTo('collection')}
          />
        )}

        {activeView === 'wishlist' && (
          <WishlistView
            items={wishlistProducts}
            onRemove={removeFromWishlist}
            onMoveToBag={moveFromWishlistToBag}
            onOpenProduct={openProduct}
            onBrowseCollection={() => navigateTo('collection')}
            onOpenFilters={() => setIsFilterOpen(true)}
          />
        )}

        {activeView === 'profile' && (
          <ProfileView
            profile={profile}
            orders={orders}
            wishlistCount={wishlistIds.length}
            onSaveProfile={(next) => {
              setProfile(next);
              showToast('Profile preferences saved');
            }}
            onOpenWishlist={() => navigateTo('wishlist')}
            onOpenCollection={() => navigateTo('collection')}
            onOpenProduct={openProduct}
          />
        )}
      </main>

      <BottomNavBar
        activeView={activeView}
        wishlistCount={wishlistIds.length}
        onNavigate={navigateTo}
      />

      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={navigateTo}
        onSelectCategory={selectCategory}
        onOpenProduct={openProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        products={PRODUCTS}
        profile={profile}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeFromCart}
        onOpenProduct={openProduct}
        onCompleteOrder={handleCompleteOrder}
        onBrowseCollection={() => navigateTo('collection')}
      />

      <FilterDrawer
        isOpen={isFilterOpen}
        filters={filters}
        matchCount={filteredProducts.length}
        onClose={() => setIsFilterOpen(false)}
        onChange={(next) => {
          setFilters(next);
          if (activeView !== 'collection') {
            setActiveView('collection');
          }
        }}
        onReset={() => setFilters(DEFAULT_FILTERS)}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      {/* Quiet Editorial Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 left-1/2 -translate-x-1/2 z-[90] bg-primary text-on-primary px-6 py-3 text-[11px] font-label uppercase tracking-[0.18em] shadow-xl animate-slide-in-up whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
