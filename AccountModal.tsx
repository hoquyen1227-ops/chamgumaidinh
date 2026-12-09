import React, { useState } from 'react';
import { Copy, Heart, Package, User, X } from 'lucide-react';
import { AppRoute, OrderRecord, Product } from '../types/shop';
import { formatVND } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface AccountModalProps {
  isOpen: boolean;
  wishlistIds: string[];
  products: Product[];
  orders: OrderRecord[];
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
  onToggleWishlist: (productId: string) => void;
  onShowToast: (msg: string) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  wishlistIds,
  products,
  orders,
  onClose,
  onNavigate,
  onToggleWishlist,
  onShowToast,
}) => {
  const [tab, setTab] = useState<'wishlist' | 'orders' | 'vouchers'>('wishlist');

  if (!isOpen) return null;

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  const copyVoucher = (code: string) => {
    navigator.clipboard?.writeText(code);
    onShowToast(`Đã sao chép mã ${code} vào bộ nhớ tạm.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Tài khoản và Yêu thích">
      <div className="fixed inset-0 bg-[#4A3D3B]/45 backdrop-blur-[2px]" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xl bg-white shadow-2xl border border-[#A68B78]/20 overflow-hidden">
        <div className="px-6 py-5 bg-[#FAF6F1] border-b border-[#A68B78]/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#E9C6CB]/60 flex items-center justify-center text-[#4A3D3B]">
              <User size={18} />
            </div>
            <div>
              <h2 className="font-display text-xl text-[#4A3D3B]">Không gian của Nàng</h2>
              <p className="text-xs text-[#A68B78]">Lưu sản phẩm yêu thích & theo dõi đơn hàng trên trình duyệt</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ tài khoản"
            className="p-2 text-[#4A3D3B]/70 hover:text-[#4A3D3B] cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#A68B78]/15 px-6 gap-6">
          <button
            type="button"
            onClick={() => setTab('wishlist')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'wishlist' ? 'border-[#4A3D3B] text-[#4A3D3B]' : 'border-transparent text-[#A68B78]'
            }`}
          >
            Yêu thích ({wishlistProducts.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'orders' ? 'border-[#4A3D3B] text-[#4A3D3B]' : 'border-transparent text-[#A68B78]'
            }`}
          >
            Đơn hàng ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('vouchers')}
            className={`py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'vouchers' ? 'border-[#4A3D3B] text-[#4A3D3B]' : 'border-transparent text-[#A68B78]'
            }`}
          >
            Mã ưu đãi (3)
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {tab === 'wishlist' && (
            <>
              {wishlistProducts.length === 0 ? (
                <div className="text-center py-10">
                  <Heart size={28} className="mx-auto text-[#A68B78] mb-3" />
                  <p className="text-sm font-medium text-[#4A3D3B]">Chưa có sản phẩm yêu thích</p>
                  <p className="text-xs text-[#A68B78] mt-1">
                    Nhấn biểu tượng trái tim trên sản phẩm để lưu lại phong cách nàng thích.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {wishlistProducts.map((p) => (
                    <div key={p.id} className="flex items-center gap-4 p-3 border border-[#F5EDE3] hover:bg-[#FAF6F1]">
                      <div className="w-14 h-18 bg-[#F5EDE3] shrink-0 overflow-hidden">
                        <ResilientImage src={p.primaryImage} alt={p.name} className="w-full h-full object-cover object-top" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigate({ page: 'product', slug: p.slug });
                          }}
                          className="text-sm font-medium text-[#4A3D3B] hover:text-[#A68B78] text-left truncate block w-full cursor-pointer"
                        >
                          {p.name}
                        </button>
                        <p className="text-xs font-semibold text-[#4A3D3B] tabular-nums mt-1">
                          {formatVND(p.salePrice ?? p.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(p.id)}
                        className="text-xs text-[#A68B78] hover:text-[#4A3D3B] px-2 py-1 cursor-pointer"
                      >
                        Xóa
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'orders' && (
            <>
              {orders.length === 0 ? (
                <div className="text-center py-10">
                  <Package size={28} className="mx-auto text-[#A68B78] mb-3" />
                  <p className="text-sm font-medium text-[#4A3D3B]">Chưa có đơn hàng nào</p>
                  <p className="text-xs text-[#A68B78] mt-1">
                    Các đơn hàng đặt tại CHẠM GU sẽ hiển thị chi tiết tại đây.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.orderCode} className="border border-[#A68B78]/20 p-4 space-y-2 bg-[#FAF6F1]/50">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#4A3D3B]">Mã đơn: {order.orderCode}</span>
                        <span className="text-[#A68B78]">{order.createdAt}</span>
                      </div>
                      <p className="text-xs text-[#4A3D3B]/80">
                        Người nhận: {order.customerName} · {order.paymentMethod === 'COD' ? 'Thanh toán COD' : 'Chuyển khoản ngân hàng'}
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-[#A68B78]/15 text-xs">
                        <span>{order.items.reduce((s, i) => s + i.quantity, 0)} sản phẩm</span>
                        <span className="font-semibold text-[#4A3D3B] tabular-nums">{formatVND(order.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'vouchers' && (
            <div className="space-y-3">
              {[
                { code: 'CHAMGU10', desc: 'Giảm 10% đơn hàng đầu tiên (tối đa 150.000đ)' },
                { code: 'CHAMGU50K', desc: 'Giảm ngay 50.000đ cho đơn hàng từ 500.000đ' },
                { code: 'FREESHIP', desc: 'Miễn phí vận chuyển toàn quốc mọi giá trị đơn' },
              ].map((v) => (
                <div
                  key={v.code}
                  className="flex items-center justify-between gap-4 p-4 border border-[#A68B78]/25 bg-[#FAF6F1]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#4A3D3B] tracking-wider">{v.code}</p>
                    <p className="text-xs text-[#4A3D3B]/75 mt-0.5">{v.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyVoucher(v.code)}
                    className="inline-flex items-center gap-1.5 bg-white border border-[#4A3D3B]/30 hover:bg-[#4A3D3B] hover:text-white text-[#4A3D3B] text-xs font-medium px-3 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Copy size={13} />
                    <span>Sao chép</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
