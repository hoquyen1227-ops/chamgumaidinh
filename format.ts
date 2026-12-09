export function formatVND(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(Math.round(amount))}đ`;
}

export function getDiscountPercent(price: number, salePrice?: number): number {
  if (!salePrice || salePrice >= price) return 0;
  return Math.round(((price - salePrice) / price) * 100);
}

export const FREE_SHIPPING_THRESHOLD = 499000;
export const STANDARD_SHIPPING_FEE = 30000;

export interface PromoEvaluation {
  valid: boolean;
  code: string;
  discount: number;
  freeShipping: boolean;
  message: string;
}

export function evaluatePromoCode(rawCode: string, subtotal: number): PromoEvaluation {
  const code = rawCode.trim().toUpperCase();
  if (!code) {
    return { valid: false, code: '', discount: 0, freeShipping: false, message: '' };
  }
  if (code === 'CHAMGU10') {
    const discount = Math.min(Math.round(subtotal * 0.1), 150000);
    return {
      valid: true,
      code,
      discount,
      freeShipping: false,
      message: 'Áp dụng thành công mã CHAMGU10: Giảm 10% đơn hàng (tối đa 150.000đ).',
    };
  }
  if (code === 'CHAMGU50K') {
    if (subtotal < 500000) {
      return {
        valid: false,
        code,
        discount: 0,
        freeShipping: false,
        message: 'Mã CHAMGU50K áp dụng cho đơn hàng từ 500.000đ.',
      };
    }
    return {
      valid: true,
      code,
      discount: 50000,
      freeShipping: false,
      message: 'Áp dụng thành công mã CHAMGU50K: Giảm 50.000đ.',
    };
  }
  if (code === 'FREESHIP') {
    return {
      valid: true,
      code,
      discount: 0,
      freeShipping: true,
      message: 'Áp dụng thành công mã FREESHIP: Miễn phí vận chuyển toàn quốc.',
    };
  }
  return {
    valid: false,
    code,
    discount: 0,
    freeShipping: false,
    message: 'Mã giảm giá chưa hợp lệ. Thử mã CHAMGU10 hoặc CHAMGU50K.',
  };
}
