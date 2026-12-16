import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AppRoute } from '../types/shop';
import { trackMarketingEvent } from '../utils/tracking';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onShowToast: (message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onShowToast }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      onShowToast('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    setSubscribed(true);
    trackMarketingEvent('Lead', { content_name: 'Newsletter Signup' });
    onShowToast('Đăng ký thành công! Mã ưu đãi bạn mới của nàng là CHAMGU10.');
    setEmail('');
  };

  return (
    <footer className="bg-[#4A3D3B] text-[#F5EDE3] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F5EDE3]/15">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="font-display text-2xl font-semibold tracking-[0.06em] text-white cursor-pointer"
            >
              CHẠM GU
            </button>
            <p className="text-sm text-[#F5EDE3]/80 leading-relaxed max-w-sm">
              Chạm phong cách – Chạm chất riêng. Thương hiệu thời trang nữ tối giản, nữ tính chuẩn phong cách Hàn Quốc dành cho cô gái 18–28 tuổi tự tin tỏa sáng mỗi ngày.
            </p>
            <p className="text-xs italic text-[#E9C6CB]">
              “Mặc đúng gu, tự tin là chính mình!”
            </p>
            {/* Social Links */}
            <div className="pt-2 flex items-center gap-4 text-xs font-medium">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5EDE3]/80 hover:text-[#E9C6CB] underline underline-offset-4 transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-[#F5EDE3]/30">·</span>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5EDE3]/80 hover:text-[#E9C6CB] underline underline-offset-4 transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-[#F5EDE3]/30">·</span>
              <a
                href="https://www.tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5EDE3]/80 hover:text-[#E9C6CB] underline underline-offset-4 transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.16em] text-[#E9C6CB] font-semibold">
              Danh mục
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F5EDE3]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'Áo nữ' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Áo nữ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'Quần nữ' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Quần nữ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'Chân váy' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Chân váy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'Đầm nữ' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Đầm nữ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'collections' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Bộ sưu tập
                </button>
              </li>
            </ul>
          </div>

          {/* Brand & Care Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.16em] text-[#E9C6CB] font-semibold">
              Về chúng tôi
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F5EDE3]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Câu chuyện Chạm Gu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Liên hệ & Tư vấn
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'checkout' })}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Giỏ hàng & Thanh toán
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.16em] text-[#E9C6CB] font-semibold">
              Nhận ưu đãi & Lookbook mới
            </h4>
            <p className="text-sm text-[#F5EDE3]/80 leading-relaxed">
              Đăng ký email để nhận ngay mã giảm 10% (<span className="font-semibold text-white">CHAMGU10</span>) và thông tin bộ sưu tập mới nhất.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#F5EDE3]/10 border border-[#E9C6CB]/40 px-4 py-3 text-xs text-[#F5EDE3]">
                <Check size={16} className="text-[#E9C6CB] shrink-0" />
                <span>Đã đăng ký nhận bản tin! Dùng mã <strong>CHAMGU10</strong> khi thanh toán.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-stretch gap-2 pt-1">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email nhận ưu đãi
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email của nàng..."
                  className="flex-1 min-w-0 bg-white/10 border border-[#F5EDE3]/25 px-3.5 py-2.5 text-sm text-white placeholder:text-[#F5EDE3]/50 focus:outline-none focus:border-[#E9C6CB]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#E9C6CB] hover:bg-[#dfc0c5] text-[#4A3D3B] text-xs font-semibold px-4 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Đăng ký</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
            <p className="text-[11px] text-[#F5EDE3]/60 pt-1">
              Showroom mẫu (Minh họa): 128 Đường Thảo Điền, TP. Thủ Đức, TP. HCM
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5EDE3]/60">
          <p>© {new Date().getFullYear()} CHẠM GU. Chạm phong cách – Chạm chất riêng.</p>
          <p>Hỗ trợ đổi size trong 7 ngày · Kiểm tra hàng trước khi thanh toán (COD)</p>
        </div>
      </div>
    </footer>
  );
};
