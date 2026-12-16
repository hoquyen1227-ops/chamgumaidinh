import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { AppRoute, MainCategory, Product } from '../types/shop';
import { formatVND } from '../utils/format';
import { trackMarketingEvent } from '../utils/tracking';
import { ResilientImage } from './ResilientImage';

interface SearchModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  products,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
  }, [query, products]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackMarketingEvent('Search', { search_string: query });
    onClose();
    onNavigate({ page: 'shop', category: 'Tất cả', query });
  };

  const quickCategories: MainCategory[] = ['Áo nữ', 'Quần nữ', 'Chân váy', 'Đầm nữ'];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4" role="dialog" aria-modal="true" aria-label="Tìm kiếm sản phẩm">
      <div className="fixed inset-0 bg-[#4A3D3B]/45 backdrop-blur-[2px]" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-white shadow-2xl border border-[#A68B78]/20 p-6 sm:p-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl text-[#4A3D3B]">Tìm kiếm thiết kế</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm kiếm"
            className="p-2 text-[#4A3D3B]/70 hover:text-[#4A3D3B] cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-b-2 border-[#4A3D3B] pb-2">
          <Search size={18} className="text-[#A68B78] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm áo sơ mi, quần suông, chân váy xếp ly, đầm linen..."
            className="flex-1 text-sm sm:text-base text-[#4A3D3B] placeholder:text-[#A68B78]/70 focus:outline-none bg-transparent"
          />
          <button
            type="submit"
            className="text-xs font-semibold uppercase tracking-wider text-[#4A3D3B] hover:text-[#A68B78] px-3 py-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            Tìm tất cả
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#A68B78]">Gợi ý nhanh:</span>
          {quickCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                onClose();
                onNavigate({ page: 'shop', category: cat });
              }}
              className="text-xs text-[#4A3D3B] bg-[#FAF6F1] hover:bg-[#E9C6CB]/50 px-3 py-1.5 transition-colors cursor-pointer"
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-6">
          <p className="text-xs uppercase tracking-[0.15em] text-[#A68B78] mb-3">
            {query.trim() ? `Kết quả phù hợp (${results.length})` : 'Thiết kế được quan tâm'}
          </p>
          {results.length === 0 ? (
            <p className="text-sm text-[#4A3D3B]/70 py-6 text-center">
              Không tìm thấy sản phẩm khớp với “{query}”. Nàng thử từ khóa khác nhé.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
              {results.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate({ page: 'product', slug: item.slug });
                  }}
                  className="flex items-center gap-3 p-2.5 text-left hover:bg-[#FAF6F1] border border-transparent hover:border-[#A68B78]/20 transition-colors cursor-pointer"
                >
                  <div className="w-14 h-18 bg-[#F5EDE3] shrink-0 overflow-hidden">
                    <ResilientImage
                      src={item.primaryImage}
                      alt={item.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-[#A68B78]">{item.subCategory}</p>
                    <p className="text-sm font-medium text-[#4A3D3B] truncate">{item.name}</p>
                    <p className="text-xs font-semibold text-[#4A3D3B] tabular-nums mt-0.5">
                      {formatVND(item.salePrice ?? item.price)}
                    </p>
                  </div>
                  <ArrowRight size={14} className="text-[#A68B78] shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
