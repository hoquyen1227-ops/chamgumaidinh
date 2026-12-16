import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types/shop';
import { formatVND, getDiscountPercent } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (slug: string) => void;
  onQuickAdd: (product: Product) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenProduct,
  onQuickAdd,
  isWishlisted = false,
  onToggleWishlist,
}) => {
  const activePrice = product.salePrice ?? product.price;
  const discount = getDiscountPercent(product.price, product.salePrice);

  const subtleLabel = discount > 0 ? `-${discount}%` : product.isNew ? 'Mới' : null;

  return (
    <article className="group flex flex-col bg-white border border-[#A68B78]/15 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(74,61,59,0.06)]">
      {/* 3:4 Editorial Portrait */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5EDE3]">
        <button
          type="button"
          onClick={() => onOpenProduct(product.slug)}
          className="block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A3D3B]"
          aria-label={`Xem chi tiết ${product.name}`}
        >
          <ResilientImage
            src={product.primaryImage}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </button>

        {/* Single quiet editorial marker (never pill spam) */}
        {subtleLabel && (
          <span className="pointer-events-none absolute top-3 left-3 bg-white/92 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#4A3D3B]">
            {subtleLabel}
          </span>
        )}

        {/* Wishlist button */}
        {onToggleWishlist && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={isWishlisted ? `Bỏ thích ${product.name}` : `Lưu ${product.name} vào yêu thích`}
            className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-white/90 text-[#4A3D3B] hover:bg-[#E9C6CB] transition-colors cursor-pointer"
          >
            <Heart
              size={16}
              className={isWishlisted ? 'fill-[#4A3D3B] text-[#4A3D3B]' : 'text-[#4A3D3B]'}
            />
          </button>
        )}

        {/* Quick add overlay bar on hover / touch accessible */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="flex-1 flex items-center justify-center gap-2 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-medium py-2.5 px-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag size={14} />
            <span>Thêm vào giỏ</span>
          </button>
        </div>
      </div>

      {/* Uniform Metadata */}
      <div className="flex flex-col flex-1 justify-between p-4">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-[#A68B78]">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.subCategory}</span>
          </div>

          <h3 className="mt-1.5 font-sans text-sm sm:text-[15px] font-medium text-[#4A3D3B] leading-snug line-clamp-2">
            <button
              type="button"
              onClick={() => onOpenProduct(product.slug)}
              className="text-left hover:text-[#A68B78] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
        </div>

        <div className="mt-3 pt-3 border-t border-[#F5EDE3] flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#4A3D3B]">
              {formatVND(activePrice)}
            </span>
            {product.salePrice && (
              <span className="text-xs text-[#A68B78] line-through">
                {formatVND(product.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1" aria-label="Màu sắc có sẵn">
            {product.colors.slice(0, 3).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="w-3 h-3 rounded-full border border-[#A68B78]/40"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
