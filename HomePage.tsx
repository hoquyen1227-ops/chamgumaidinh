import React, { useState } from 'react';
import { ArrowRight, Check, Copy, ShoppingBag, Star } from 'lucide-react';
import { COLLECTIONS, HOME_FEEDBACK, IMAGES, LOOKBOOK_OUTFITS } from '../data/products';
import { AppRoute, Product } from '../types/shop';
import { formatVND } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  products: Product[];
  wishlistIds: string[];
  onNavigate: (route: AppRoute) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onShowToast: (msg: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  wishlistIds,
  onNavigate,
  onQuickAdd,
  onToggleWishlist,
  onShowToast,
}) => {
  const [selectedLookId, setSelectedLookId] = useState<string>(LOOKBOOK_OUTFITS[0].id);

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const activeLook = LOOKBOOK_OUTFITS.find((l) => l.id === selectedLookId) ?? LOOKBOOK_OUTFITS[0];
  const activeLookItems = activeLook.itemIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const handleCopyCode = () => {
    navigator.clipboard?.writeText('CHAMGU10');
    onShowToast('Đã sao chép mã CHAMGU10 – Giảm 10% cho đơn đầu tiên.');
  };

  const handleAddLookSet = () => {
    activeLookItems.forEach((item) => onQuickAdd(item));
    onShowToast(`Đã thêm trọn bộ “${activeLook.title}” vào giỏ hàng.`);
  };

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative bg-[#F5EDE3] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[540px] lg:min-h-[620px]">
          <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-14 lg:py-20 order-2 lg:order-1">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A68B78] font-medium">
              Minimalist · Korean Style · Modern Chic
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-medium text-[#4A3D3B] leading-[1.15] mt-4">
              Chạm phong cách – Chạm chất riêng.
            </h1>
            <p className="mt-5 text-base text-[#4A3D3B]/80 leading-relaxed max-w-md">
              Mặc đúng gu, tự tin là chính mình! Thiết kế nữ tính, tối giản và vừa vặn dành riêng cho cô gái trẻ 18–28 tuổi.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
                className="inline-flex items-center gap-2.5 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Khám phá ngay</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'collections' })}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#4A3D3B] hover:text-[#A68B78] underline underline-offset-4 px-3 py-3 transition-colors cursor-pointer whitespace-nowrap"
              >
                Xem Lookbook 2026
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-full order-1 lg:order-2">
            <ResilientImage
              src={IMAGES.hero}
              alt="CHẠM GU – Chạm phong cách, chạm chất riêng"
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* 2. Sản phẩm bán chạy */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Được yêu thích nhất</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#4A3D3B] mt-1.5">
                Sản phẩm bán chạy
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3D3B] hover:text-[#A68B78] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>Xem tất cả sản phẩm</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={(slug) => onNavigate({ page: 'product', slug })}
                onQuickAdd={onQuickAdd}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Bộ sưu tập nổi bật */}
      <section className="py-16 sm:py-20 bg-[#FAF6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Cảm hứng 2026</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#4A3D3B] mt-1.5">
                Bộ sưu tập nổi bật
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections' })}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3D3B] hover:text-[#A68B78] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>Khám phá Lookbook</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => onNavigate({ page: 'shop', category: 'Tất cả', collectionId: col.id })}
                className="group relative aspect-[3/4] w-full overflow-hidden bg-[#F5EDE3] text-left cursor-pointer"
              >
                <ResilientImage
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A3D3B]/85 via-[#4A3D3B]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#E9C6CB]">
                    {col.subtitle}
                  </p>
                  <h3 className="font-display text-2xl mt-1">{col.title}</h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#F5EDE3] group-hover:text-[#E9C6CB] transition-colors">
                    <span>Mua theo bộ sưu tập</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Banner Chương trình khuyến mãi */}
      <section className="bg-[#E9C6CB]/45 border-y border-[#A68B78]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#4A3D3B]/80 font-medium">
              Ưu đãi đặc biệt dành cho bạn mới
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#4A3D3B]">
              Giảm ngay 10% cho đơn đầu tiên & Miễn phí vận chuyển từ 499.000đ
            </h2>
            <p className="text-sm text-[#4A3D3B]/80">
              Áp dụng cho toàn bộ thiết kế áo, quần suông, chân váy và đầm mới nhất tại CHẠM GU.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-2 bg-white border border-dashed border-[#4A3D3B]/40 hover:border-[#4A3D3B] text-[#4A3D3B] text-xs font-semibold tracking-widest px-4 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>MÃ: CHAMGU10</span>
              <Copy size={14} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
              className="inline-flex items-center gap-2 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Mua sắm ngay</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Sản phẩm mới */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Vừa cập bến</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#4A3D3B] mt-1.5">
                Sản phẩm mới
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3D3B] hover:text-[#A68B78] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>Khám phá thêm</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={(slug) => onNavigate({ page: 'product', slug })}
                onQuickAdd={onQuickAdd}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Khu vực Gợi ý phối đồ (Mix & Match Interactive) */}
      <section className="py-16 sm:py-20 bg-[#F5EDE3]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Mix & Match cùng Stylist</p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#4A3D3B] mt-1.5">
                Gợi ý phối đồ chuẩn gu
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {LOOKBOOK_OUTFITS.map((look) => (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setSelectedLookId(look.id)}
                  className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selectedLookId === look.id
                      ? 'bg-[#4A3D3B] text-white'
                      : 'bg-white text-[#4A3D3B] border border-[#A68B78]/25 hover:bg-[#FAF6F1]'
                  }`}
                >
                  {look.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#A68B78]/15 p-6 sm:p-8">
            <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-[#FAF6F1] overflow-hidden">
              <ResilientImage
                src={activeLook.image}
                alt={activeLook.title}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A68B78]">
                  {activeLook.occasion}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#4A3D3B] mt-1">
                  {activeLook.title}
                </h3>
                <p className="text-sm text-[#4A3D3B]/80 mt-3 leading-relaxed">
                  {activeLook.description}
                </p>
                <p className="mt-3 text-xs text-[#A68B78] bg-[#FAF6F1] p-3.5 leading-relaxed">
                  <strong className="text-[#4A3D3B]">Gợi ý mặc đẹp:</strong> {activeLook.stylingTip}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.15em] text-[#A68B78]">
                  Sản phẩm trong bản phối
                </p>
                {activeLookItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3 border border-[#F5EDE3] hover:bg-[#FAF6F1] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-16 bg-[#F5EDE3] shrink-0 overflow-hidden">
                        <ResilientImage
                          src={item.primaryImage}
                          alt={item.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onNavigate({ page: 'product', slug: item.slug })}
                          className="text-sm font-medium text-[#4A3D3B] hover:text-[#A68B78] truncate block text-left cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <p className="text-xs font-semibold text-[#4A3D3B] tabular-nums mt-0.5">
                          {formatVND(item.salePrice ?? item.price)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="text-xs font-medium text-[#4A3D3B] border border-[#4A3D3B]/30 hover:bg-[#4A3D3B] hover:text-white px-3 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      + Thêm
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddLookSet}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-[0.14em] py-3.5 transition-colors cursor-pointer"
              >
                <ShoppingBag size={15} />
                <span>Thêm trọn bộ phối đồ vào giỏ</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Feedback Khách hàng */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Trải nghiệm thực tế</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#4A3D3B] mt-1.5">
              Nàng nói gì về CHẠM GU
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {HOME_FEEDBACK.map((fb) => (
              <article
                key={fb.id}
                className="flex flex-col justify-between bg-[#FAF6F1] border border-[#A68B78]/15 p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#A68B78]" aria-label="Đánh giá 5 sao">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={14} className="fill-[#A68B78]" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-[#4A3D3B]/85 leading-relaxed">
                    “{fb.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#A68B78]/15">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4A3D3B]">
                    <span>{fb.name}</span>
                    <Check size={13} className="text-[#A68B78]" />
                  </div>
                  <p className="text-xs text-[#A68B78] mt-0.5">{fb.role}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'product', slug: fb.productSlug })}
                    className="mt-2 text-xs text-[#4A3D3B] underline underline-offset-4 hover:text-[#A68B78] text-left cursor-pointer"
                  >
                    Đã mua: {fb.productName}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
