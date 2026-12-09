import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/products';
import { AppRoute, Product } from '../types/shop';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

interface CollectionsPageProps {
  products: Product[];
  wishlistIds: string[];
  onNavigate: (route: AppRoute) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  products,
  wishlistIds,
  onNavigate,
  onQuickAdd,
  onToggleWishlist,
}) => {
  return (
    <div className="bg-[#FAF6F1] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">
            Lookbook & Capsule 2026
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#4A3D3B] mt-2">
            Bộ sưu tập CHẠM GU
          </h1>
          <p className="text-sm sm:text-base text-[#4A3D3B]/80 mt-4 leading-relaxed">
            Mỗi bộ sưu tập là một chương nhỏ về phong cách sống của cô gái hiện đại — nơi sự tối giản, mềm mại và tinh thần tự tin hòa làm một.
          </p>
        </div>

        {COLLECTIONS.map((col, idx) => {
          const colProducts = col.featuredProductIds
            .map((id) => products.find((p) => p.id === id))
            .filter((p): p is Product => Boolean(p));

          return (
            <section
              key={col.id}
              className="bg-white border border-[#A68B78]/15 p-6 sm:p-10 space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div
                  className={`lg:col-span-6 aspect-[4/3] bg-[#F5EDE3] overflow-hidden ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <ResilientImage
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">
                    {col.season} · {col.subtitle}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#4A3D3B]">
                    {col.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A3D3B]/80 leading-relaxed">
                    {col.description}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'shop', category: 'Tất cả', collectionId: col.id })
                      }
                      className="inline-flex items-center gap-2 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors cursor-pointer"
                    >
                      <span>Xem toàn bộ bộ sưu tập</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#F5EDE3]">
                <h3 className="text-xs uppercase tracking-[0.16em] text-[#A68B78] mb-5">
                  Thiết kế tiêu biểu trong {col.title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {colProducts.slice(0, 4).map((product) => (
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
          );
        })}
      </div>
    </div>
  );
};
