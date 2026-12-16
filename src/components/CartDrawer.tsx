import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../types/shop';
import { formatVND, FREE_SHIPPING_THRESHOLD } from '../utils/format';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onContinueShopping,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Giỏ hàng">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#4A3D3B]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-6 py-5 border-b border-[#A68B78]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={19} className="text-[#4A3D3B]" />
            <h2 className="font-display text-xl text-[#4A3D3B]">
              Giỏ hàng ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="p-2 text-[#4A3D3B]/70 hover:text-[#4A3D3B] hover:bg-[#FAF6F1] cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-[#FAF6F1] border-b border-[#A68B78]/15">
            <p className="text-xs text-[#4A3D3B]">
              {remainingForFreeShip === 0 ? (
                <span>Đơn hàng của nàng đã được <strong className="font-semibold">Miễn phí vận chuyển</strong>.</span>
              ) : (
                <span>
                  Mua thêm <strong className="font-semibold tabular-nums">{formatVND(remainingForFreeShip)}</strong> để được miễn phí giao hàng.
                </span>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full bg-[#E9C6CB]/40 overflow-hidden">
              <div
                className="h-full bg-[#4A3D3B] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 flex items-center justify-center bg-[#F5EDE3] text-[#A68B78] mb-4">
                <ShoppingBag size={26} />
              </div>
              <p className="font-display text-lg text-[#4A3D3B]">Giỏ hàng đang trống</p>
              <p className="text-sm text-[#4A3D3B]/70 mt-1 max-w-xs">
                Khám phá ngay các thiết kế tối giản, thanh lịch phù hợp với phong cách của nàng.
              </p>
              <button
                type="button"
                onClick={onContinueShopping}
                className="mt-6 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 transition-colors cursor-pointer"
              >
                Khám phá sản phẩm
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 pb-5 border-b border-[#F5EDE3] last:border-b-0"
              >
                <div className="w-20 h-26 shrink-0 bg-[#F5EDE3] overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-[#4A3D3B] leading-snug line-clamp-2">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Xóa ${item.name}`}
                        className="p-1 text-[#A68B78] hover:text-[#4A3D3B] cursor-pointer shrink-0"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-[#A68B78]">
                      Màu: {item.color.name} · Size: {item.size}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-[#A68B78]/30">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        aria-label="Giảm số lượng"
                        className="w-7 h-7 flex items-center justify-center text-[#4A3D3B] hover:bg-[#FAF6F1] cursor-pointer"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        aria-label="Tăng số lượng"
                        className="w-7 h-7 flex items-center justify-center text-[#4A3D3B] hover:bg-[#FAF6F1] cursor-pointer"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-[#4A3D3B] tabular-nums">
                      {formatVND(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout CTA */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#A68B78]/15 bg-[#FAF6F1] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#4A3D3B]/80">Tạm tính</span>
              <span className="text-lg font-semibold text-[#4A3D3B] tabular-nums">
                {formatVND(subtotal)}
              </span>
            </div>
            <p className="text-xs text-[#A68B78]">
              Mã giảm giá <strong className="text-[#4A3D3B]">CHAMGU10</strong> và phí vận chuyển được tính ở bước thanh toán.
            </p>
            <button
              type="button"
              onClick={onCheckout}
              className="w-full bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-sm font-semibold uppercase tracking-wider py-3.5 transition-colors cursor-pointer"
            >
              Tiến hành thanh toán
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
