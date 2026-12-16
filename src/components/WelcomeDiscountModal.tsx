import React, { useEffect, useState } from 'react';
import { Copy, Gift, X } from 'lucide-react';
import { IMAGES } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface WelcomeDiscountModalProps {
  onShowToast: (msg: string) => void;
  onExplore: () => void;
}

export const WelcomeDiscountModal: React.FC<WelcomeDiscountModalProps> = ({
  onShowToast,
  onExplore,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('chamgu_welcome_popup_shown');
    if (alreadyShown) return;

    let hasScrolledOrInteracted = false;
    let dwellCompleted = false;
    let timerId: number | undefined;

    const tryOpen = () => {
      if (hasScrolledOrInteracted && dwellCompleted && !sessionStorage.getItem('chamgu_welcome_popup_shown')) {
        sessionStorage.setItem('chamgu_welcome_popup_shown', '1');
        setIsOpen(true);
      }
    };

    const handleInteraction = () => {
      hasScrolledOrInteracted = true;
      tryOpen();
    };

    window.addEventListener('scroll', handleInteraction, { passive: true, once: true });
    window.addEventListener('pointerdown', handleInteraction, { passive: true, once: true });

    // Respect UX guideline: minimum 10s dwell + user interaction intent before showing promo modal
    timerId = window.setTimeout(() => {
      dwellCompleted = true;
      tryOpen();
    }, 10500);

    return () => {
      if (timerId) window.clearTimeout(timerId);
      window.removeEventListener('scroll', handleInteraction);
      window.removeEventListener('pointerdown', handleInteraction);
    };
  }, []);

  if (!isOpen) return null;

  const handleCopyAndShop = () => {
    navigator.clipboard?.writeText('CHAMGU10');
    onShowToast('Đã sao chép mã CHAMGU10 – Giảm 10% cho đơn hàng đầu tiên!');
    setIsOpen(false);
    onExplore();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Ưu đãi dành cho khách hàng mới">
      <div className="fixed inset-0 bg-[#4A3D3B]/50 backdrop-blur-[2px]" onClick={() => setIsOpen(false)} />

      <div className="relative z-10 w-full max-w-xl bg-white shadow-2xl grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Đóng ưu đãi bạn mới"
          className="absolute top-3 right-3 z-20 w-8 h-8 flex items-center justify-center bg-white/90 text-[#4A3D3B] hover:bg-[#F5EDE3] cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="sm:col-span-5 h-48 sm:h-auto bg-[#F5EDE3]">
          <ResilientImage
            src={IMAGES.chanVay}
            alt="Ưu đãi bạn mới CHẠM GU"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-center bg-[#FAF6F1]">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A68B78]">
            <Gift size={14} />
            <span>Quà tặng làm quen</span>
          </div>

          <h3 className="font-display text-2xl text-[#4A3D3B] mt-2 leading-snug">
            Giảm 10% cho đơn hàng đầu tiên
          </h3>

          <p className="text-sm text-[#4A3D3B]/80 mt-2.5 leading-relaxed">
            Chào nàng ghé thăm CHẠM GU. Sử dụng mã ưu đãi bên dưới khi thanh toán để trải nghiệm phong cách tối giản thanh lịch.
          </p>

          <div className="mt-5 flex items-center justify-between bg-white border border-dashed border-[#A68B78] px-4 py-3">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#A68B78] block">Mã ưu đãi bạn mới</span>
              <span className="text-base font-semibold tracking-widest text-[#4A3D3B]">CHAMGU10</span>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText('CHAMGU10');
                onShowToast('Đã sao chép mã CHAMGU10.');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A3D3B] hover:text-[#A68B78] cursor-pointer"
            >
              <Copy size={14} />
              <span>Sao chép</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyAndShop}
            className="mt-4 w-full bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-wider py-3.5 transition-colors cursor-pointer"
          >
            Nhận mã & Khám phá ngay
          </button>
        </div>
      </div>
    </div>
  );
};
