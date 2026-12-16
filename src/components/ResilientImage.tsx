import React, { useState } from 'react';
import { MainCategory } from '../types/shop';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackTitle = 'CHẠM GU',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5EDE3] via-[#FAF6F1] to-[#E9C6CB]/40 text-[#4A3D3B] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#A68B78]"
        >
          <path
            d="M18 5C19.6569 5 21 6.34315 21 8C21 9.25 20.1 10.2 18.8 10.6L18 11L29 18.5C30.2 19.3 29.6 21 28.1 21H7.9C6.4 21 5.8 19.3 7 18.5L18 11"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M10 21V29H26V21" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-display text-sm tracking-wide text-[#4A3D3B]">{fallbackTitle}</span>
        <span className="text-[11px] text-[#A68B78] mt-1">Chạm phong cách – Chạm chất riêng</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
      loading="lazy"
    />
  );
};

export const GarmentTechnicalSketch: React.FC<{
  category: MainCategory;
  name: string;
  material: string;
  fitNote: string;
}> = ({ category, name, material, fitNote }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between bg-[#F5EDE3] border border-[#A68B78]/20 p-6 sm:p-8 text-[#4A3D3B]">
      <div className="flex items-center justify-between border-b border-[#A68B78]/20 pb-3">
        <span className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Bản vẽ phom dáng</span>
        <span className="text-xs text-[#A68B78]">{category}</span>
      </div>

      <div className="my-auto py-6 flex flex-col items-center">
        <svg viewBox="0 0 220 220" className="w-44 h-44 text-[#4A3D3B]" fill="none" aria-hidden="true">
          {category === 'Áo nữ' && (
            <>
              <path
                d="M72 44L110 58L148 44L182 70L168 106L148 94V180H72V94L52 106L38 70L72 44Z"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="#FFFFFF"
                fillOpacity="0.65"
              />
              <path d="M92 46C96 58 103 64 110 64C117 64 124 58 128 46" stroke="#A68B78" strokeWidth="1.4" />
              <line x1="110" y1="64" x2="110" y2="180" stroke="#A68B78" strokeDasharray="3 3" strokeWidth="1.2" />
            </>
          )}
          {category === 'Quần nữ' && (
            <>
              <path
                d="M66 36H154L164 188H122L110 102L98 188H56L66 36Z"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="#FFFFFF"
                fillOpacity="0.65"
              />
              <line x1="65" y1="48" x2="155" y2="48" stroke="#A68B78" strokeWidth="1.3" />
              <line x1="90" y1="54" x2="86" y2="178" stroke="#A68B78" strokeDasharray="3 3" strokeWidth="1.1" />
              <line x1="130" y1="54" x2="134" y2="178" stroke="#A68B78" strokeDasharray="3 3" strokeWidth="1.1" />
            </>
          )}
          {category === 'Chân váy' && (
            <>
              <path
                d="M78 44H142L174 176C136 184 84 184 46 176L78 44Z"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="#FFFFFF"
                fillOpacity="0.65"
              />
              <line x1="76" y1="54" x2="144" y2="54" stroke="#A68B78" strokeWidth="1.3" />
              <path d="M96 54L84 178M110 54V180M124 54L136 178" stroke="#A68B78" strokeDasharray="3 3" strokeWidth="1.1" />
            </>
          )}
          {category === 'Đầm nữ' && (
            <>
              <path
                d="M84 36L110 58L136 36L154 78L142 96L172 182C136 188 84 188 48 182L78 96L66 78L84 36Z"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="#FFFFFF"
                fillOpacity="0.65"
              />
              <line x1="78" y1="96" x2="142" y2="96" stroke="#E9C6CB" strokeWidth="2.4" />
              <line x1="110" y1="96" x2="122" y2="128" stroke="#A68B78" strokeWidth="1.3" />
            </>
          )}
          <line x1="28" y1="196" x2="192" y2="196" stroke="#A68B78" strokeWidth="1" strokeDasharray="2 3" />
        </svg>
        <p className="font-display text-base text-center mt-2 text-[#4A3D3B]">{name}</p>
      </div>

      <div className="space-y-2 border-t border-[#A68B78]/20 pt-3 text-xs leading-relaxed">
        <p>
          <span className="font-semibold text-[#4A3D3B]">Chất liệu:</span>{' '}
          <span className="text-[#4A3D3B]/80">{material}</span>
        </p>
        <p>
          <span className="font-semibold text-[#4A3D3B]">Ghi chú phom dáng:</span>{' '}
          <span className="text-[#4A3D3B]/80">{fitNote}</span>
        </p>
      </div>
    </div>
  );
};
