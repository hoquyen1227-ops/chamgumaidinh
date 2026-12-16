import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { AppRoute, CartItem, OrderRecord } from '../types/shop';
import {
  evaluatePromoCode,
  formatVND,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from '../utils/format';
import { trackMarketingEvent } from '../utils/tracking';
import { ResilientImage } from '../components/ResilientImage';

interface CheckoutPageProps {
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCompleteOrder: (order: OrderRecord) => void;
  onNavigate: (route: AppRoute) => void;
  onShowToast: (msg: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  onUpdateQty,
  onRemoveItem,
  onCompleteOrder,
  onNavigate,
  onShowToast,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'BANK_TRANSFER'>('COD');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const promoResult = useMemo(
    () => evaluatePromoCode(appliedCode, subtotal),
    [appliedCode, subtotal]
  );

  const shippingFee = useMemo(() => {
    if (items.length === 0) return 0;
    if (subtotal >= FREE_SHIPPING_THRESHOLD || promoResult.freeShipping) return 0;
    return STANDARD_SHIPPING_FEE;
  }, [items.length, subtotal, promoResult.freeShipping]);

  const total = Math.max(0, subtotal - promoResult.discount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = evaluatePromoCode(promoInput, subtotal);
    if (!promoInput.trim()) return;
    if (res.valid) {
      setAppliedCode(res.code);
      onShowToast(res.message);
    } else {
      onShowToast(res.message);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      onShowToast('Giỏ hàng của nàng đang trống.');
      return;
    }
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      onShowToast('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng.');
      return;
    }

    const orderCode = `CG-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: OrderRecord = {
      orderCode,
      createdAt: new Date().toLocaleDateString('vi-VN'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim() || undefined,
      paymentMethod,
      promoCode: promoResult.valid ? promoResult.code : undefined,
      subtotal,
      discount: promoResult.discount,
      shippingFee,
      total,
      items: [...items],
    };

    trackMarketingEvent('Purchase', {
      value: total,
      currency: 'VND',
      num_items: items.reduce((s, i) => s + i.quantity, 0),
    });

    setConfirmedOrder(newOrder);
    onCompleteOrder(newOrder);
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#FAF6F1] py-14 sm:py-20 min-h-[75vh]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 bg-white border border-[#A68B78]/20 p-8 sm:p-10">
          <div className="flex items-center gap-3 text-[#4A3D3B]">
            <CheckCircle2 size={28} className="text-[#A68B78] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">
                Đặt hàng thành công (Đơn hàng mô phỏng)
              </p>
              <h1 className="font-display text-2xl sm:text-3xl text-[#4A3D3B]">
                Cảm ơn {confirmedOrder.customerName}!
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#4A3D3B]/80 leading-relaxed">
            Đơn hàng <strong className="text-[#4A3D3B]">{confirmedOrder.orderCode}</strong> đã được ghi nhận trên trình duyệt của bạn. Website đang ở chế độ trải nghiệm mẫu nên chưa phát sinh giao dịch thanh toán thật.
          </p>

          <div className="mt-6 bg-[#FAF6F1] p-5 space-y-2 text-xs sm:text-sm">
            <p><strong className="text-[#4A3D3B]">Người nhận:</strong> {confirmedOrder.customerName}</p>
            <p><strong className="text-[#4A3D3B]">Số điện thoại:</strong> {confirmedOrder.phone}</p>
            <p><strong className="text-[#4A3D3B]">Địa chỉ:</strong> {confirmedOrder.address}</p>
            <p>
              <strong className="text-[#4A3D3B]">Thanh toán:</strong>{' '}
              {confirmedOrder.paymentMethod === 'COD'
                ? 'Thanh toán khi nhận hàng (COD)'
                : 'Chuyển khoản ngân hàng'}
            </p>
          </div>

          <div className="mt-6 border-t border-[#F5EDE3] pt-5 space-y-2 text-sm tabular-nums">
            <div className="flex justify-between">
              <span className="text-[#4A3D3B]/75">Tạm tính</span>
              <span>{formatVND(confirmedOrder.subtotal)}</span>
            </div>
            {confirmedOrder.discount > 0 && (
              <div className="flex justify-between text-[#A68B78]">
                <span>Giảm giá ({confirmedOrder.promoCode})</span>
                <span>-{formatVND(confirmedOrder.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#4A3D3B]/75">Phí vận chuyển</span>
              <span>{confirmedOrder.shippingFee === 0 ? 'Miễn phí' : formatVND(confirmedOrder.shippingFee)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#F5EDE3] font-semibold text-base">
              <span>Tổng thanh toán</span>
              <span>{formatVND(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
              className="bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors cursor-pointer"
            >
              Tiếp tục mua sắm
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="bg-white border border-[#A68B78]/40 hover:bg-[#FAF6F1] text-[#4A3D3B] text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors cursor-pointer"
            >
              Về trang chủ
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6F1] py-10 sm:py-14 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
          className="inline-flex items-center gap-1.5 text-xs text-[#4A3D3B] hover:text-[#A68B78] mb-6 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Tiếp tục chọn sản phẩm</span>
        </button>

        <h1 className="font-display text-3xl sm:text-4xl text-[#4A3D3B] mb-8">
          Giỏ hàng & Thanh toán
        </h1>

        {items.length === 0 ? (
          <div className="bg-white border border-[#A68B78]/15 p-12 text-center">
            <p className="font-display text-2xl text-[#4A3D3B]">Giỏ hàng hiện đang trống</p>
            <p className="text-sm text-[#4A3D3B]/75 mt-2">
              Nàng hãy chọn những món đồ ưng ý từ cửa hàng CHẠM GU trước khi thanh toán nhé.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
              className="mt-6 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors cursor-pointer"
            >
              Khám phá sản phẩm
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Customer Form & Payment */}
            <form
              onSubmit={handlePlaceOrder}
              className="lg:col-span-7 bg-white border border-[#A68B78]/15 p-6 sm:p-8 space-y-6"
            >
              <div>
                <h2 className="font-display text-xl text-[#4A3D3B] pb-3 border-b border-[#F5EDE3]">
                  1. Thông tin nhận hàng
                </h2>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="co-name" className="block text-xs font-medium text-[#4A3D3B] mb-1.5">
                      Họ và tên người nhận *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nguyễn Lan Anh"
                      className="w-full border border-[#A68B78]/30 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A3D3B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-phone" className="block text-xs font-medium text-[#4A3D3B] mb-1.5">
                      Số điện thoại *
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="w-full border border-[#A68B78]/30 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A3D3B]"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="co-address" className="block text-xs font-medium text-[#4A3D3B] mb-1.5">
                    Địa chỉ nhận hàng chi tiết *
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                    className="w-full border border-[#A68B78]/30 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A3D3B]"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="co-note" className="block text-xs font-medium text-[#4A3D3B] mb-1.5">
                    Ghi chú đơn hàng (tùy chọn)
                  </label>
                  <textarea
                    id="co-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ví dụ: Giao giờ hành chính, gọi trước khi giao..."
                    className="w-full border border-[#A68B78]/30 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A3D3B]"
                  />
                </div>
              </div>

              <div>
                <h2 className="font-display text-xl text-[#4A3D3B] pb-3 border-b border-[#F5EDE3]">
                  2. Phương thức thanh toán
                </h2>
                <div className="mt-4 space-y-3">
                  <label
                    className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                      paymentMethod === 'COD'
                        ? 'border-[#4A3D3B] bg-[#FAF6F1]'
                        : 'border-[#A68B78]/25 hover:bg-[#FAF6F1]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="mt-1 accent-[#4A3D3B]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#4A3D3B]">
                        Thanh toán khi nhận hàng (COD)
                      </p>
                      <p className="text-xs text-[#4A3D3B]/75 mt-0.5">
                        Kiểm tra đúng mẫu mã và kích cỡ trước khi thanh toán cho đơn vị vận chuyển.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                      paymentMethod === 'BANK_TRANSFER'
                        ? 'border-[#4A3D3B] bg-[#FAF6F1]'
                        : 'border-[#A68B78]/25 hover:bg-[#FAF6F1]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === 'BANK_TRANSFER'}
                      onChange={() => setPaymentMethod('BANK_TRANSFER')}
                      className="mt-1 accent-[#4A3D3B]"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#4A3D3B]">
                        Chuyển khoản ngân hàng
                      </p>
                      <p className="text-xs text-[#4A3D3B]/75 mt-0.5">
                        Xác nhận chuyển khoản nhanh qua tài khoản cửa hàng.
                      </p>
                      {paymentMethod === 'BANK_TRANSFER' && (
                        <div className="mt-3 bg-white border border-dashed border-[#A68B78]/50 p-3 text-xs text-[#4A3D3B]/85 space-y-1">
                          <p className="font-semibold text-[#4A3D3B]">Thông tin chuyển khoản minh họa (Demo):</p>
                          <p>Ngân hàng: Ngân hàng TMCP Minh Họa · Chủ TK: CHẠM GU STUDIO</p>
                          <p>Nội dung: Họ tên + Số điện thoại đặt hàng</p>
                        </div>
                      )}
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-sm font-semibold uppercase tracking-[0.14em] py-4 transition-colors cursor-pointer"
                >
                  Đặt hàng ({formatVND(total)})
                </button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#A68B78]">
                  <ShieldCheck size={14} />
                  <span>Đơn hàng mô phỏng phục vụ trải nghiệm mua sắm, không thu thập dữ liệu thanh toán thật.</span>
                </p>
              </div>
            </form>

            {/* Right: Cart Summary */}
            <aside className="lg:col-span-5 bg-white border border-[#A68B78]/15 p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-xl text-[#4A3D3B] pb-3 border-b border-[#F5EDE3]">
                Đơn hàng của nàng ({items.reduce((s, i) => s + i.quantity, 0)} sản phẩm)
              </h2>

              <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.key} className="flex gap-3.5 pb-4 border-b border-[#F5EDE3] last:border-b-0">
                    <div className="w-16 h-22 bg-[#F5EDE3] shrink-0 overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <p className="text-sm font-medium text-[#4A3D3B] line-clamp-2">{item.name}</p>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Xóa ${item.name}`}
                          className="text-[#A68B78] hover:text-[#4A3D3B] p-1 cursor-pointer shrink-0"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="text-xs text-[#A68B78] mt-0.5">
                        {item.color.name} · Size {item.size}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#A68B78]/30">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Giảm số lượng"
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#FAF6F1] cursor-pointer"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-7 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Tăng số lượng"
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#FAF6F1] cursor-pointer"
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
                ))}
              </div>

              {/* Promo Code Box */}
              <form onSubmit={handleApplyPromo} className="pt-2 border-t border-[#F5EDE3]">
                <label htmlFor="promo-code" className="block text-xs font-semibold text-[#4A3D3B] mb-2">
                  Mã giảm giá (Thử: CHAMGU10, CHAMGU50K, FREESHIP)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Nhập mã ưu đãi..."
                    className="flex-1 min-w-0 border border-[#A68B78]/30 px-3 py-2 text-sm uppercase focus:outline-none focus:border-[#4A3D3B]"
                  />
                  <button
                    type="submit"
                    className="bg-[#F5EDE3] hover:bg-[#E9C6CB] text-[#4A3D3B] text-xs font-semibold px-4 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Áp dụng
                  </button>
                </div>
                {promoResult.valid && (
                  <p className="text-xs text-[#A68B78] mt-1.5">{promoResult.message}</p>
                )}
              </form>

              {/* Cost Breakdown */}
              <div className="pt-4 border-t border-[#F5EDE3] space-y-2.5 text-sm tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#4A3D3B]/75">Tạm tính</span>
                  <span className="font-medium text-[#4A3D3B]">{formatVND(subtotal)}</span>
                </div>
                {promoResult.discount > 0 && (
                  <div className="flex justify-between text-[#A68B78]">
                    <span>Giảm giá ({promoResult.code})</span>
                    <span>-{formatVND(promoResult.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#4A3D3B]/75">Phí vận chuyển dự kiến</span>
                  <span className="font-medium text-[#4A3D3B]">
                    {shippingFee === 0 ? 'Miễn phí (0đ)' : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#F5EDE3] text-base font-semibold text-[#4A3D3B]">
                  <span>Tổng cộng</span>
                  <span className="text-lg">{formatVND(total)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
