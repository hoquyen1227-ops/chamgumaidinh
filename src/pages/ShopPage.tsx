import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { COLLECTIONS, COLOR_PALETTE_OPTIONS } from '../data/products';
import { AppRoute, MainCategory, Product, SizeCode, SubCategory } from '../types/shop';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  products: Product[];
  wishlistIds: string[];
  initialCategory?: MainCategory | 'Tất cả';
  initialSubCategory?: SubCategory;
  initialCollectionId?: string;
  initialQuery?: string;
  onNavigate: (route: AppRoute) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

const MAIN_CATEGORIES: (MainCategory | 'Tất cả')[] = [
  'Tất cả',
  'Áo nữ',
  'Quần nữ',
  'Chân váy',
  'Đầm nữ',
];

const SUBCATEGORIES_BY_MAIN: Record<MainCategory, SubCategory[]> = {
  'Áo nữ': ['Áo thun', 'Áo kiểu', 'Áo sơ mi', 'Croptop'],
  'Quần nữ': ['Quần jeans', 'Quần suông', 'Quần ống rộng'],
  'Chân váy': ['Chân váy chữ A', 'Chân váy dài', 'Chân váy xếp ly'],
  'Đầm nữ': ['Đầm đi chơi', 'Đầm công sở', 'Đầm dự tiệc'],
};

type PriceRangeKey = 'all' | 'under-350' | '350-550' | 'over-550';
type SortKey = 'newest' | 'bestseller' | 'price-asc' | 'price-desc';

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  wishlistIds,
  initialCategory = 'Tất cả',
  initialSubCategory,
  initialCollectionId,
  initialQuery = '',
  onNavigate,
  onQuickAdd,
  onToggleWishlist,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MainCategory | 'Tất cả'>(initialCategory);
  const [selectedSubCategory, setSelectedSubCategory] = useState<SubCategory | ''>(initialSubCategory ?? '');
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>(initialCollectionId ?? '');
  const [selectedPriceRange, setSelectedPriceRange] = useState<PriceRangeKey>('all');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<SizeCode | ''>('');
  const [searchTerm, setSearchTerm] = useState<string>(initialQuery);
  const [sortBy, setSortBy] = useState<SortKey>('newest');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
    setSelectedSubCategory(initialSubCategory ?? '');
    setSelectedCollectionId(initialCollectionId ?? '');
    setSearchTerm(initialQuery);
  }, [initialCategory, initialSubCategory, initialCollectionId, initialQuery]);

  const availableSubCategories = useMemo(() => {
    if (selectedCategory === 'Tất cả') {
      return Object.values(SUBCATEGORIES_BY_MAIN).flat();
    }
    return SUBCATEGORIES_BY_MAIN[selectedCategory];
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedCategory !== 'Tất cả' && p.category !== selectedCategory) return false;
      if (selectedSubCategory && p.subCategory !== selectedSubCategory) return false;
      if (selectedCollectionId && p.collectionId !== selectedCollectionId) return false;

      const activePrice = p.salePrice ?? p.price;
      if (selectedPriceRange === 'under-350' && activePrice >= 350000) return false;
      if (selectedPriceRange === '350-550' && (activePrice < 350000 || activePrice > 550000)) return false;
      if (selectedPriceRange === 'over-550' && activePrice <= 550000) return false;

      if (selectedColor && !p.colors.some((c) => c.name === selectedColor)) return false;
      if (selectedSize && !p.sizes.includes(selectedSize)) return false;

      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      const priceA = a.salePrice ?? a.price;
      const priceB = b.salePrice ?? b.price;
      if (sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-desc') return priceB - priceA;
      if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    });
  }, [
    products,
    selectedCategory,
    selectedSubCategory,
    selectedCollectionId,
    selectedPriceRange,
    selectedColor,
    selectedSize,
    searchTerm,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCategory('Tất cả');
    setSelectedSubCategory('');
    setSelectedCollectionId('');
    setSelectedPriceRange('all');
    setSelectedColor('');
    setSelectedSize('');
    setSearchTerm('');
    setSortBy('newest');
  };

  const activeCollection = COLLECTIONS.find((c) => c.id === selectedCollectionId);

  return (
    <div className="bg-[#FAF6F1] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-[#A68B78]/20 pb-8 mb-8">
          <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">
            Cửa hàng trực tuyến CHẠM GU
          </p>
          <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl text-[#4A3D3B]">
                {activeCollection
                  ? `Bộ sưu tập: ${activeCollection.title}`
                  : selectedCategory === 'Tất cả'
                  ? 'Tất cả thiết kế'
                  : selectedCategory}
              </h1>
              <p className="text-sm text-[#4A3D3B]/75 mt-2 max-w-2xl">
                {activeCollection
                  ? activeCollection.description
                  : 'Từ áo sơ mi poplin, quần suông tôn dáng đến chân váy xếp ly và đầm linen thanh lịch — sẵn sàng cho mọi ngày tự tin.'}
              </p>
            </div>
            <p className="text-xs text-[#A68B78] tabular-nums shrink-0">
              Hiển thị {filteredProducts.length} / {products.length} sản phẩm
            </p>
          </div>

          {/* Primary Category Tabs */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {MAIN_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedSubCategory('');
                  setSelectedCollectionId('');
                }}
                className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat && !selectedCollectionId
                    ? 'bg-[#4A3D3B] text-white'
                    : 'bg-white text-[#4A3D3B] border border-[#A68B78]/25 hover:bg-[#F5EDE3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Toolbar & Mobile Filter Toggle */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-2 flex-1 max-w-md bg-white border border-[#A68B78]/25 px-3.5 py-2">
            <Search size={16} className="text-[#A68B78] shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm tên sản phẩm, chất liệu..."
              className="w-full text-sm text-[#4A3D3B] placeholder:text-[#A68B78]/70 focus:outline-none bg-transparent"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowFiltersMobile((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 bg-white border border-[#A68B78]/25 px-4 py-2.5 text-xs font-medium text-[#4A3D3B] cursor-pointer"
            >
              <SlidersHorizontal size={15} />
              <span>Bộ lọc</span>
            </button>

            <div className="flex items-center gap-2 bg-white border border-[#A68B78]/25 px-3 py-2">
              <label htmlFor="shop-sort" className="text-xs text-[#A68B78] whitespace-nowrap">
                Sắp xếp:
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="text-xs font-medium text-[#4A3D3B] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="newest">Sản phẩm mới</option>
                <option value="bestseller">Bán chạy nhất</option>
                <option value="price-asc">Giá thấp đến cao</option>
                <option value="price-desc">Giá cao đến thấp</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content: Sidebar Filters + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Filters */}
          <aside
            className={`lg:col-span-3 bg-white border border-[#A68B78]/15 p-6 space-y-7 ${
              showFiltersMobile ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between border-b border-[#F5EDE3] pb-3">
              <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#4A3D3B]">
                Bộ lọc sản phẩm
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs text-[#A68B78] hover:text-[#4A3D3B] cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>Đặt lại</span>
              </button>
            </div>

            {/* Subcategories */}
            <div>
              <h3 className="text-xs font-semibold text-[#4A3D3B] mb-3">Loại sản phẩm</h3>
              <div className="flex flex-wrap gap-1.5">
                {availableSubCategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubCategory((prev) => (prev === sub ? '' : sub))}
                    className={`px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      selectedSubCategory === sub
                        ? 'bg-[#4A3D3B] text-white'
                        : 'bg-[#FAF6F1] text-[#4A3D3B]/80 hover:bg-[#F5EDE3]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-xs font-semibold text-[#4A3D3B] mb-3">Mức giá</h3>
              <div className="space-y-2">
                {[
                  { key: 'all', label: 'Tất cả mức giá' },
                  { key: 'under-350', label: 'Dưới 350.000đ' },
                  { key: '350-550', label: '350.000đ – 550.000đ' },
                  { key: 'over-550', label: 'Trên 550.000đ' },
                ].map((opt) => (
                  <label key={opt.key} className="flex items-center gap-2.5 text-xs text-[#4A3D3B]/85 cursor-pointer">
                    <input
                      type="radio"
                      name="price-range"
                      checked={selectedPriceRange === opt.key}
                      onChange={() => setSelectedPriceRange(opt.key as PriceRangeKey)}
                      className="accent-[#4A3D3B]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div>
              <h3 className="text-xs font-semibold text-[#4A3D3B] mb-3">Màu sắc</h3>
              <div className="flex flex-wrap gap-2">
                {COLOR_PALETTE_OPTIONS.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor((prev) => (prev === color.name ? '' : color.name))}
                      title={color.name}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#4A3D3B] bg-[#FAF6F1] font-medium'
                          : 'border-[#A68B78]/25 bg-white hover:bg-[#FAF6F1]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-[#A68B78]/40 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <h3 className="text-xs font-semibold text-[#4A3D3B] mb-3">Kích cỡ</h3>
              <div className="grid grid-cols-4 gap-2">
                {(['S', 'M', 'L', 'XL'] as SizeCode[]).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize((prev) => (prev === sz ? '' : sz))}
                    className={`py-2 text-xs font-medium border transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#4A3D3B] text-white border-[#4A3D3B]'
                        : 'bg-white text-[#4A3D3B] border-[#A68B78]/25 hover:bg-[#FAF6F1]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#A68B78]/15 p-12 text-center">
                <p className="font-display text-xl text-[#4A3D3B]">
                  Chưa tìm thấy thiết kế phù hợp
                </p>
                <p className="text-sm text-[#4A3D3B]/70 mt-2">
                  Nàng thử thay đổi bộ lọc màu sắc, kích cỡ hoặc xóa từ khóa tìm kiếm nhé.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 transition-colors cursor-pointer"
                >
                  Xóa toàn bộ bộ lọc
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
