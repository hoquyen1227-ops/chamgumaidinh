import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, Ruler, ShoppingBag, Star } from 'lucide-react';
import { SIZE_CHART } from '../data/products';
import { AppRoute, Product, ProductColor, ProductReview, SizeCode } from '../types/shop';
import { formatVND, getDiscountPercent } from '../utils/format';
import { trackMarketingEvent } from '../utils/tracking';
import { ProductCard } from '../components/ProductCard';
import { GarmentTechnicalSketch, ResilientImage } from '../components/ResilientImage';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  reviews: ProductReview[];
  wishlistIds: string[];
  onNavigate: (route: AppRoute) => void;
  onAddToCart: (product: Product, color: ProductColor, size: SizeCode, quantity: number, openDrawer?: boolean) => void;
  onToggleWishlist: (productId: string) => void;
  onAddReview: (review: Omit<ProductReview, 'id' | 'createdAt'>) => void;
  onShowToast: (msg: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  reviews,
  wishlistIds,
  onNavigate,
  onAddToCart,
  onToggleWishlist,
  onAddReview,
  onShowToast,
}) => {
  const [activeAngleIdx, setActiveAngleIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<SizeCode>(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Review form state
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRole, setReviewerRole] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setActiveAngleIdx(0);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    trackMarketingEvent('ViewContent', {
      content_name: product.name,
      content_ids: [product.sku],
      value: product.salePrice ?? product.price,
      currency: 'VND',
    });
  }, [product]);

  const productReviews = useMemo(
    () => reviews.filter((r) => r.productId === product.id),
    [reviews, product.id]
  );

  const relatedProducts = useMemo(() => {
    return allProducts
      .filter((p) => p.id !== product.id && (p.category === product.category || p.collectionId === product.collectionId))
      .slice(0, 4);
  }, [allProducts, product]);

  const activePrice = product.salePrice ?? product.price;
  const discount = getDiscountPercent(product.price, product.salePrice);
  const activeAngle = product.angles[activeAngleIdx] ?? product.angles[0];
  const isWishlisted = wishlistIds.includes(product.id);

  const handleBuyNow = () => {
    onAddToCart(product, selectedColor, selectedSize, quantity, false);
    onNavigate({ page: 'checkout' });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) {
      onShowToast('Vui lòng điền tên và cảm nhận của nàng về sản phẩm.');
      return;
    }
    onAddReview({
      productId: product.id,
      authorName: reviewerName.trim(),
      authorRole: reviewerRole.trim() || 'Khách hàng CHẠM GU',
      rating: reviewRating,
      sizePurchased: selectedSize,
      colorPurchased: selectedColor.name,
      comment: reviewComment.trim(),
    });
    setReviewerName('');
    setReviewerRole('');
    setReviewComment('');
    onShowToast('Cảm ơn nàng đã gửi đánh giá cho CHẠM GU!');
  };

  return (
    <div className="bg-white py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A68B78] mb-8">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: product.category })}
            className="inline-flex items-center gap-1.5 text-[#4A3D3B] hover:text-[#A68B78] cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Quay lại {product.category}</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{product.subCategory}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#4A3D3B] font-medium truncate">{product.name}</span>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Multi-angle gallery */}
          <div className="lg:col-span-7 space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[3/4] w-full bg-[#F5EDE3] overflow-hidden relative">
              {activeAngle.isSketch ? (
                <GarmentTechnicalSketch
                  category={product.category}
                  name={product.name}
                  material={product.material}
                  fitNote={product.fitNote}
                />
              ) : (
                <ResilientImage
                  src={activeAngle.image}
                  alt={`${product.name} - ${activeAngle.label}`}
                  objectPosition={activeAngle.objectPosition ?? 'center top'}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    activeAngle.scaleClass ?? ''
                  }`}
                />
              )}
              <span className="absolute bottom-3 left-3 bg-white/90 px-3 py-1.5 text-xs text-[#4A3D3B]">
                {activeAngle.label}
              </span>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {product.angles.map((angle, idx) => (
                <button
                  key={angle.label}
                  type="button"
                  onClick={() => setActiveAngleIdx(idx)}
                  className={`relative aspect-[3/4] overflow-hidden border-2 transition-colors cursor-pointer ${
                    activeAngleIdx === idx ? 'border-[#4A3D3B]' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  {angle.isSketch ? (
                    <div className="w-full h-full bg-[#F5EDE3] flex flex-col items-center justify-center p-2 text-center">
                      <Ruler size={18} className="text-[#4A3D3B] mb-1" />
                      <span className="text-[10px] font-medium text-[#4A3D3B]">Thông số phom</span>
                    </div>
                  ) : (
                    <ResilientImage
                      src={angle.image}
                      alt={angle.label}
                      objectPosition={angle.objectPosition ?? 'center top'}
                      className={`w-full h-full object-cover ${angle.scaleClass ?? ''}`}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Purchase & Spec Module */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs text-[#A68B78]">
                <span className="uppercase tracking-[0.16em]">
                  {product.category} · {product.subCategory}
                </span>
                <span>SKU: {product.sku}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl text-[#4A3D3B] mt-2 leading-snug">
                {product.name}
              </h1>

              <div className="mt-3 flex items-center gap-3 text-xs text-[#4A3D3B]/80">
                <span className="inline-flex items-center gap-1 font-medium">
                  <Star size={14} className="fill-[#A68B78] text-[#A68B78]" />
                  {product.rating.toFixed(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{product.reviewCount + productReviews.length} đánh giá</span>
                <span aria-hidden="true">·</span>
                <span>Còn hàng</span>
              </div>

              <div className="mt-5 flex items-baseline gap-3 tabular-nums">
                <span className="text-2xl sm:text-3xl font-semibold text-[#4A3D3B]">
                  {formatVND(activePrice)}
                </span>
                {product.salePrice && (
                  <>
                    <span className="text-base text-[#A68B78] line-through">
                      {formatVND(product.price)}
                    </span>
                    <span className="text-xs font-semibold text-[#4A3D3B] bg-[#E9C6CB]/60 px-2 py-0.5">
                      Tiết kiệm {discount}%
                    </span>
                  </>
                )}
              </div>
            </div>

            <p className="text-sm text-[#4A3D3B]/85 leading-relaxed border-t border-[#F5EDE3] pt-5">
              {product.description}
            </p>

            {/* Color Selection */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="font-semibold text-[#4A3D3B]">Màu sắc: {selectedColor.name}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#4A3D3B] bg-[#FAF6F1] font-semibold text-[#4A3D3B]'
                          : 'border-[#A68B78]/30 text-[#4A3D3B]/80 hover:border-[#4A3D3B]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#A68B78]/40"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection + Size Chart */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="font-semibold text-[#4A3D3B]">Kích cỡ: Size {selectedSize}</span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((v) => !v)}
                  className="inline-flex items-center gap-1 text-[#A68B78] hover:text-[#4A3D3B] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler size={13} />
                  <span>{showSizeGuide ? 'Ẩn bảng kích thước' : 'Xem bảng kích thước'}</span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2.5">
                {(['S', 'M', 'L', 'XL'] as SizeCode[]).map((sz) => {
                  const available = product.sizes.includes(sz);
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={!available}
                      onClick={() => available && setSelectedSize(sz)}
                      className={`py-2.5 text-xs font-semibold border transition-colors ${
                        !available
                          ? 'border-[#F5EDE3] text-[#A68B78]/40 bg-[#FAF6F1] cursor-not-allowed line-through'
                          : active
                          ? 'border-[#4A3D3B] bg-[#4A3D3B] text-white cursor-pointer'
                          : 'border-[#A68B78]/30 text-[#4A3D3B] hover:border-[#4A3D3B] cursor-pointer'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-4 bg-[#FAF6F1] border border-[#A68B78]/20 p-4 overflow-x-auto">
                  <p className="text-xs font-semibold text-[#4A3D3B] mb-2">
                    Bảng quy đổi kích thước chuẩn CHẠM GU
                  </p>
                  <table className="w-full text-[11px] text-left tabular-nums">
                    <thead>
                      <tr className="border-b border-[#A68B78]/20 text-[#A68B78]">
                        <th className="py-1.5 pr-2">Size</th>
                        <th className="py-1.5 pr-2">Ngực</th>
                        <th className="py-1.5 pr-2">Eo</th>
                        <th className="py-1.5 pr-2">Mông</th>
                        <th className="py-1.5">Cân nặng</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_CHART.map((row) => (
                        <tr key={row.size} className="border-b border-[#F5EDE3] last:border-b-0">
                          <td className="py-1.5 pr-2 font-semibold">{row.size}</td>
                          <td className="py-1.5 pr-2">{row.bust}</td>
                          <td className="py-1.5 pr-2">{row.waist}</td>
                          <td className="py-1.5 pr-2">{row.hip}</td>
                          <td className="py-1.5">{row.weight}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Quantity & CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#A68B78]/35 h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Giảm số lượng"
                    className="w-11 h-full flex items-center justify-center text-[#4A3D3B] hover:bg-[#FAF6F1] cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Tăng số lượng"
                    className="w-11 h-full flex items-center justify-center text-[#4A3D3B] hover:bg-[#FAF6F1] cursor-pointer"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(product, selectedColor, selectedSize, quantity, true)}
                  className="flex-1 h-12 inline-flex items-center justify-center gap-2 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag size={16} />
                  <span>Thêm vào giỏ hàng</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Lưu vào yêu thích"
                  className="w-12 h-12 flex items-center justify-center border border-[#A68B78]/35 hover:bg-[#FAF6F1] cursor-pointer shrink-0"
                >
                  <Heart size={18} className={isWishlisted ? 'fill-[#4A3D3B] text-[#4A3D3B]' : 'text-[#4A3D3B]'} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 bg-[#E9C6CB] hover:bg-[#dfb5bc] text-[#4A3D3B] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Mua ngay
              </button>
            </div>

            {/* Material & Care Specifications */}
            <div className="border-t border-[#F5EDE3] pt-5 space-y-4 text-sm">
              <div>
                <h2 className="text-xs uppercase tracking-[0.16em] text-[#A68B78] font-semibold">
                  Chất liệu & Đặc điểm nổi bật
                </h2>
                <p className="mt-2 font-medium text-[#4A3D3B]">{product.material}</p>
                <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[#4A3D3B]/80">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check size={14} className="text-[#A68B78] mt-1 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#FAF6F1] p-4 text-xs text-[#4A3D3B]/80 leading-relaxed">
                <strong className="text-[#4A3D3B]">Hướng dẫn bảo quản:</strong> {product.careInstructions}
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section className="mt-20 pt-14 border-t border-[#A68B78]/20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Phản hồi thực tế</p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#4A3D3B] mt-1">
                Đánh giá sản phẩm
              </h2>
            </div>

            {productReviews.length === 0 ? (
              <p className="text-sm text-[#4A3D3B]/70 bg-[#FAF6F1] p-6">
                Sản phẩm hiện có {product.reviewCount} lượt đánh giá hài lòng ({product.rating.toFixed(1)}/5 sao). Nàng hãy là người đầu tiên chia sẻ chi tiết cảm nhận nhé!
              </p>
            ) : (
              <div className="space-y-4">
                {productReviews.map((rev) => (
                  <article key={rev.id} className="bg-[#FAF6F1] p-5 border border-[#A68B78]/15">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#4A3D3B]">{rev.authorName}</p>
                        <p className="text-xs text-[#A68B78]">
                          {rev.authorRole} · Màu {rev.colorPurchased} · Size {rev.sizePurchased}
                        </p>
                      </div>
                      <span className="text-xs text-[#A68B78]">{rev.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-0.5 mt-2">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} size={13} className="fill-[#A68B78] text-[#A68B78]" />
                      ))}
                    </div>
                    <p className="mt-2.5 text-sm text-[#4A3D3B]/85 leading-relaxed">{rev.comment}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Write a review */}
          <div className="lg:col-span-5 bg-[#FAF6F1] border border-[#A68B78]/15 p-6 sm:p-7 h-fit">
            <h3 className="font-display text-xl text-[#4A3D3B]">Gửi nhận xét của nàng</h3>
            <p className="text-xs text-[#A68B78] mt-1">
              Chia sẻ trải nghiệm phom dáng và chất liệu giúp các bạn nữ khác chọn đúng gu.
            </p>
            <form onSubmit={handleSubmitReview} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#4A3D3B] mb-1">Số sao đánh giá</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setReviewRating(num)}
                      className="p-1 cursor-pointer"
                      aria-label={`Chọn ${num} sao`}
                    >
                      <Star
                        size={18}
                        className={num <= reviewRating ? 'fill-[#A68B78] text-[#A68B78]' : 'text-[#A68B78]/35'}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="rev-name" className="block text-xs font-medium text-[#4A3D3B] mb-1">
                  Tên của nàng *
                </label>
                <input
                  id="rev-name"
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Ví dụ: Minh Thư"
                  className="w-full bg-white border border-[#A68B78]/30 px-3 py-2 text-sm focus:outline-none focus:border-[#4A3D3B]"
                />
              </div>
              <div>
                <label htmlFor="rev-role" className="block text-xs font-medium text-[#4A3D3B] mb-1">
                  Nghề nghiệp / Độ tuổi (tùy chọn)
                </label>
                <input
                  id="rev-role"
                  type="text"
                  value={reviewerRole}
                  onChange={(e) => setReviewerRole(e.target.value)}
                  placeholder="Ví dụ: Sinh viên, 20 tuổi"
                  className="w-full bg-white border border-[#A68B78]/30 px-3 py-2 text-sm focus:outline-none focus:border-[#4A3D3B]"
                />
              </div>
              <div>
                <label htmlFor="rev-comment" className="block text-xs font-medium text-[#4A3D3B] mb-1">
                  Cảm nhận về sản phẩm *
                </label>
                <textarea
                  id="rev-comment"
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Chia sẻ về chất vải, độ vừa vặn..."
                  className="w-full bg-white border border-[#A68B78]/30 px-3 py-2 text-sm focus:outline-none focus:border-[#4A3D3B]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-wider py-3 transition-colors cursor-pointer"
              >
                Gửi đánh giá
              </button>
            </form>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-20 pt-14 border-t border-[#A68B78]/20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Gợi ý dành riêng</p>
              <h2 className="font-display text-2xl sm:text-3xl text-[#4A3D3B] mt-1">
                Sản phẩm liên quan
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onOpenProduct={(slug) => onNavigate({ page: 'product', slug })}
                onQuickAdd={(p) => onAddToCart(p, p.colors[0], p.sizes[0], 1, true)}
                isWishlisted={wishlistIds.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
