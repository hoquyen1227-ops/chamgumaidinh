import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';

import { INITIAL_REVIEWS, PRODUCTS } from './data/products';
import {
  AppRoute,
  CartItem,
  OrderRecord,
  Product,
  ProductColor,
  ProductReview,
  SizeCode,
} from './types/shop';

import { trackMarketingEvent, updateDocumentSEO } from './utils/tracking';

import { AccountModal } from './components/AccountModal';
import { CartDrawer } from './components/CartDrawer';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SearchModal } from './components//SearchModal';
import { WelcomeDiscountModal } from './components/WelcomeDiscountModal';

import { AboutPage } from './pages/AboutPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

const STORAGE_KEYS = {
  cart: 'chamgu_cart_v1',
  wishlist: 'chamgu_wishlist_v1',
  orders: 'chamgu_orders_v1',
  reviews: 'chamgu_reviews_v1',
};

function parseRouteFromPathname(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/trang-chu') return { page: 'home' };
  if (clean === '/san-pham') return { page: 'shop', category: 'Tất cả' };
  if (clean.startsWith('/san-pham/')) {
    const slug = clean.replace('/san-pham/', '');
    return { page: 'product', slug };
  }
  if (clean === '/bo-suu-tap') return { page: 'collections' };
  if (clean === '/ve-cham-gu') return { page: 'about' };
  if (clean === '/lien-he') return { page: 'contact' };
  if (clean === '/thanh-toan') return { page: 'checkout' };
  return { page: 'home' };
}

function routeToPathname(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'shop':
      return '/san-pham';
    case 'product':
      return `/san-pham/${route.slug}`;
    case 'collections':
      return '/bo-suu-tap';
    case 'about':
      return '/ve-cham-gu';
    case 'contact':
      return '/lien-he';
    case 'checkout':
      return '/thanh-toan';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromPathname(window.location.pathname) : { page: 'home' }
  );

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.cart);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.wishlist);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.orders);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.reviews);
      return saved ? (JSON.parse(saved) as ProductReview[]) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // Ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // Ignore
    }
  }, [reviews]);

  // Browser back/forward sync
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Dynamic SEO per page
  useEffect(() => {
    if (route.page === 'home') {
      updateDocumentSEO(
        'CHẠM GU – Chạm Phong Cách, Chạm Chất Riêng',
        'Thương hiệu thời trang nữ tối giản, nữ tính, chuẩn Korean Style & Modern Chic dành cho nàng 18–28 tuổi.'
      );
    } else if (route.page === 'shop') {
      updateDocumentSEO(
        'Sản phẩm – CHẠM GU Thời Trang Nữ',
        'Khám phá áo nữ, quần suông, chân váy xếp ly và đầm nữ thanh lịch mới nhất tại CHẠM GU.'
      );
    } else if (route.page === 'product') {
      const found = PRODUCTS.find((p) => p.slug === route.slug);
      updateDocumentSEO(
        found ? `${found.name} – CHẠM GU` : 'Chi tiết sản phẩm – CHẠM GU',
        found?.description ?? 'Chi tiết thiết kế thời trang nữ tinh tế tại CHẠM GU.'
      );
    } else if (route.page === 'collections') {
      updateDocumentSEO(
        'Bộ sưu tập Lookbook – CHẠM GU',
        'Ngắm nhìn bộ sưu tập Nàng Thơ Công Sở, Cuối Tuần Nhẹ Nhàng và Tối Giản Thanh Lịch từ CHẠM GU.'
      );
    } else if (route.page === 'about') {
      updateDocumentSEO(
        'Về Chạm Gu – Câu Chuyện Thương Hiệu',
        'Mặc đúng gu, tự tin là chính mình! Tìm hiểu câu chuyện, tầm nhìn và giá trị cốt lõi của CHẠM GU.'
      );
    } else if (route.page === 'contact') {
      updateDocumentSEO(
        'Liên hệ & Tư vấn – CHẠM GU',
        'Liên hệ đội ngũ CHẠM GU để được tư vấn chọn size, gợi ý phối đồ và hỗ trợ đơn hàng nhanh chóng.'
      );
    } else if (route.page === 'checkout') {
      updateDocumentSEO(
        'Giỏ hàng & Thanh toán – CHẠM GU',
        'Hoàn tất đơn hàng thời trang nữ CHẠM GU với mã ưu đãi CHAMGU10 và thanh toán COD tiện lợi.'
      );
    }
    trackMarketingEvent('PageView');
  }, [route]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const targetPath = routeToPathname(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      color: ProductColor = product.colors[0],
      size: SizeCode = product.sizes[0],
      quantity: number = 1,
      openDrawer: boolean = true
    ) => {
      const key = `${product.id}_${color.name}_${size}`;
      const activePrice = product.salePrice ?? product.price;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.primaryImage,
            price: activePrice,
            originalPrice: product.price,
            color,
            size,
            quantity,
          },
        ];
      });

      trackMarketingEvent('AddToCart', {
        content_name: product.name,
        content_ids: [product.sku],
        value: activePrice * quantity,
        currency: 'VND',
      });

      showToast(`Đã thêm “${product.name}” (Size ${size}) vào giỏ hàng.`);
      if (openDrawer) {
        setIsCartOpen(true);
      }
    },
    [showToast]
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeCartItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Đã bỏ khỏi danh sách yêu thích.' : 'Đã lưu vào sản phẩm yêu thích.');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const handleCompleteOrder = useCallback(
    (order: OrderRecord) => {
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      showToast(`Đặt hàng thành công! Mã đơn của nàng là ${order.orderCode}.`);
    },
    [showToast]
  );

  const handleAddReview = useCallback((newRev: Omit<ProductReview, 'id' | 'createdAt'>) => {
    const entry: ProductReview = {
      ...newRev,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };
    setReviews((prev) => [entry, ...prev]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const activeProduct = useMemo(() => {
    if (route.page !== 'product') return null;
    return PRODUCTS.find((p) => p.slug === route.slug) ?? PRODUCTS[0];
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F1] text-[#4A3D3B]">
      <Header
        currentRoute={route}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onNavigate={navigate}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onNavigate={navigate}
            onQuickAdd={(p) => addToCart(p, p.colors[0], p.sizes[0], 1, true)}
            onToggleWishlist={toggleWishlist}
            onShowToast={showToast}
          />
        )}

        {route.page === 'shop' && (
          <ShopPage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            initialCategory={route.category}
            initialSubCategory={route.subCategory}
            initialCollectionId={route.collectionId}
            initialQuery={route.query}
            onNavigate={navigate}
            onQuickAdd={(p) => addToCart(p, p.colors[0], p.sizes[0], 1, true)}
            onToggleWishlist={toggleWishlist}
          />
        )}

        {route.page === 'product' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={PRODUCTS}
            reviews={reviews}
            wishlistIds={wishlistIds}
            onNavigate={navigate}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            onAddReview={handleAddReview}
            onShowToast={showToast}
          />
        )}

        {route.page === 'collections' && (
          <CollectionsPage
            products={PRODUCTS}
            wishlistIds={wishlistIds}
            onNavigate={navigate}
            onQuickAdd={(p) => addToCart(p, p.colors[0], p.sizes[0], 1, true)}
            onToggleWishlist={toggleWishlist}
          />
        )}

        {route.page === 'about' && <AboutPage onNavigate={navigate} />}

        {route.page === 'contact' && <ContactPage onShowToast={showToast} />}

        {route.page === 'checkout' && (
          <CheckoutPage
            items={cart}
            onUpdateQty={updateCartQty}
            onRemoveItem={removeCartItem}
            onCompleteOrder={handleCompleteOrder}
            onNavigate={navigate}
            onShowToast={showToast}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onShowToast={showToast} />

      {/* Overlays & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          trackMarketingEvent('InitiateCheckout', {
            num_items: cartCount,
          });
          navigate({ page: 'checkout' });
        }}
        onContinueShopping={() => {
          setIsCartOpen(false);
          navigate({ page: 'shop', category: 'Tất cả' });
        }}
      />

      <SearchModal
        isOpen={isSearchOpen}
        products={PRODUCTS}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigate}
      />

      <AccountModal
        isOpen={isAccountOpen}
        wishlistIds={wishlistIds}
        products={PRODUCTS}
        orders={orders}
        onClose={() => setIsAccountOpen(false)}
        onNavigate={navigate}
        onToggleWishlist={toggleWishlist}
        onShowToast={showToast}
      />

      <WelcomeDiscountModal
        onShowToast={showToast}
        onExplore={() => navigate({ page: 'shop', category: 'Tất cả' })}
      />

      <FloatingContact onShowToast={showToast} />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#4A3D3B] text-white text-xs sm:text-sm px-5 py-3 shadow-xl flex items-center gap-2.5 max-w-[90vw]"
        >
          <Check size={15} className="text-[#E9C6CB] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
