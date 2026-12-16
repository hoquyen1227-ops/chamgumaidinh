import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { AppRoute } from '../types/shop';

interface HeaderProps {
  currentRoute: AppRoute;
  cartCount: number;
  wishlistCount: number;
  onNavigate: (route: AppRoute) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  cartCount,
  wishlistCount,
  onNavigate,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
}) => {
  const [showPromoBar, setShowPromoBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; route: AppRoute; pageKey: AppRoute['page'] }[] = [
    { label: 'Trang chủ', route: { page: 'home' }, pageKey: 'home' },
    { label: 'Sản phẩm', route: { page: 'shop', category: 'Tất cả' }, pageKey: 'shop' },
    { label: 'Bộ sưu tập', route: { page: 'collections' }, pageKey: 'collections' },
    { label: 'Về Chạm Gu', route: { page: 'about' }, pageKey: 'about' },
    { label: 'Liên hệ', route: { page: 'contact' }, pageKey: 'contact' },
  ];

  const handleNavClick = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Slim promotional announcement bar (<= 36px) */}
      {showPromoBar && (
        <div className="bg-[#4A3D3B] text-[#F5EDE3] text-xs px-4 py-2 flex items-center justify-center relative">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
            className="text-center truncate pr-7 hover:text-[#E9C6CB] transition-colors cursor-pointer"
          >
            Bạn mới giảm 10% với mã <strong className="font-semibold text-[#E9C6CB]">CHAMGU10</strong> · Miễn phí vận chuyển từ 499.000đ
          </button>
          <button
            type="button"
            onClick={() => setShowPromoBar(false)}
            aria-label="Đóng thanh thông báo khuyến mãi"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#F5EDE3]/70 hover:text-white cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Clean 3-Zone Top Bar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#A68B78]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark + mobile trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden p-2 -ml-2 text-[#4A3D3B] hover:text-[#A68B78] cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick({ page: 'home' });
              }}
              className="font-display text-2xl font-semibold tracking-[0.06em] text-[#4A3D3B] whitespace-nowrap shrink-0"
            >
              CHẠM GU
            </a>
          </div>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Điều hướng chính">
            {navItems.map((item) => {
              const isActive =
                currentRoute.page === item.pageKey ||
                (item.pageKey === 'shop' && currentRoute.page === 'product');
              return (
                <a
                  key={item.label}
                  href={
                    item.pageKey === 'home'
                      ? '/'
                      : item.pageKey === 'shop'
                      ? '/san-pham'
                      : item.pageKey === 'collections'
                      ? '/bo-suu-tap'
                      : item.pageKey === 'about'
                      ? '/ve-cham-gu'
                      : '/lien-he'
                  }
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.route);
                  }}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#4A3D3B]'
                      : 'text-[#4A3D3B]/70 hover:text-[#4A3D3B]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#4A3D3B] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Search, Account & Cart */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Tìm kiếm sản phẩm"
              className="w-10 h-10 flex items-center justify-center text-[#4A3D3B] hover:bg-[#F5EDE3] transition-colors cursor-pointer"
            >
              <Search size={19} />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Tài khoản và sản phẩm yêu thích"
              className="relative w-10 h-10 flex items-center justify-center text-[#4A3D3B] hover:bg-[#F5EDE3] transition-colors cursor-pointer"
            >
              <User size={19} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E9C6CB] border border-[#4A3D3B]" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Mở giỏ hàng"
              className="flex items-center gap-2 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag size={16} />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="tabular-nums bg-[#E9C6CB] text-[#4A3D3B] text-[11px] font-semibold px-1.5 py-0.5 min-w-[20px] text-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#A68B78]/15 bg-white px-4 py-4 space-y-1">
            {navItems.map((item) => {
              const isActive = currentRoute.page === item.pageKey;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`block w-full text-left px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F5EDE3] text-[#4A3D3B]'
                      : 'text-[#4A3D3B]/80 hover:bg-[#FAF6F1]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>
    </div>
  );
};
