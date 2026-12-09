export type MainCategory = 'Áo nữ' | 'Quần nữ' | 'Chân váy' | 'Đầm nữ';

export type SubCategory =
  | 'Áo thun'
  | 'Áo kiểu'
  | 'Áo sơ mi'
  | 'Croptop'
  | 'Quần jeans'
  | 'Quần suông'
  | 'Quần ống rộng'
  | 'Chân váy chữ A'
  | 'Chân váy dài'
  | 'Chân váy xếp ly'
  | 'Đầm đi chơi'
  | 'Đầm công sở'
  | 'Đầm dự tiệc';

export type SizeCode = 'S' | 'M' | 'L' | 'XL';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductAngle {
  label: string;
  image: string;
  objectPosition?: string;
  scaleClass?: string;
  isSketch?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: MainCategory;
  subCategory: SubCategory;
  price: number;
  salePrice?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  collectionId: string;
  description: string;
  material: string;
  features: string[];
  careInstructions: string;
  colors: ProductColor[];
  sizes: SizeCode[];
  primaryImage: string;
  angles: ProductAngle[];
  rating: number;
  reviewCount: number;
  fitNote: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  authorName: string;
  authorRole: string;
  rating: number;
  sizePurchased: SizeCode;
  colorPurchased: string;
  comment: string;
  createdAt: string;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  color: ProductColor;
  size: SizeCode;
  quantity: number;
}

export interface CollectionInfo {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  season: string;
  image: string;
  featuredProductIds: string[];
}

export interface LookbookOutfit {
  id: string;
  title: string;
  occasion: string;
  description: string;
  image: string;
  itemIds: string[];
  stylingTip: string;
}

export interface OrderRecord {
  orderCode: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  note?: string;
  paymentMethod: 'COD' | 'BANK_TRANSFER';
  promoCode?: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  items: CartItem[];
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'shop'; category?: MainCategory | 'Tất cả'; subCategory?: SubCategory; collectionId?: string; query?: string }
  | { page: 'product'; slug: string }
  | { page: 'collections' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'checkout' };
