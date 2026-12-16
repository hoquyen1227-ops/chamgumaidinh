import React from 'react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/products';
import { AppRoute } from '../types/shop';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const coreValues = [
    {
      index: '01.',
      title: 'Tối giản & Tinh tế',
      desc: 'Đề cao phom dáng chuẩn mực, đường cắt gọn gàng và bảng màu trung tính dịu mắt để nàng dễ dàng phối đồ mỗi ngày mà không bị lỗi mốt.',
    },
    {
      index: '02.',
      title: 'Vừa vặn vóc dáng Việt',
      desc: 'Mỗi thiết kế từ size S đến XL đều được cân chỉnh tỉ mỉ theo số đo phụ nữ Việt từ 18–28 tuổi, giúp tôn ưu điểm và che khuyết điểm khéo léo.',
    },
    {
      index: '03.',
      title: 'Chất liệu thân thiện',
      desc: 'Ưu tiên vải cotton poplin, linen thoáng nhẹ và lụa satin mềm mịn, mang lại sự dễ chịu suốt cả ngày học tập hay làm việc.',
    },
    {
      index: '04.',
      title: 'Giá trị hợp lý',
      desc: 'Cân bằng hài hòa giữa thẩm mỹ chuẩn boutique Hàn Quốc và mức giá vừa tầm với sinh viên, nhân viên văn phòng trẻ.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Intro Hero */}
      <section className="bg-[#F5EDE3] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">
              Câu chuyện thương hiệu
            </p>
            <h1 className="font-display text-3xl sm:text-5xl text-[#4A3D3B] leading-tight">
              Mặc đúng gu, tự tin là chính mình!
            </h1>
            <blockquote className="text-base sm:text-lg text-[#4A3D3B]/90 leading-relaxed pt-2">
              “Chạm Gu được hình thành từ mong muốn giúp các cô gái trẻ tìm thấy phong cách thời trang phù hợp với cá tính và cuộc sống của mình. Chúng tôi tin rằng mỗi cô gái đều có một gu thẩm mỹ riêng và thời trang chính là cách thể hiện chất riêng ấy.”
            </blockquote>
            <p className="text-sm text-[#A68B78] italic">
              CHẠM GU – Chạm phong cách, Chạm chất riêng.
            </p>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] bg-white overflow-hidden">
            <ResilientImage
              src={IMAGES.lookbook}
              alt="Không gian và tinh thần thương hiệu CHẠM GU"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#FAF6F1] border border-[#A68B78]/15 p-8 sm:p-10 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Tầm nhìn</p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#4A3D3B]">
              Người bạn đồng hành phong cách của phụ nữ trẻ Việt
            </h2>
            <p className="text-sm text-[#4A3D3B]/80 leading-relaxed pt-2">
              Trở thành thương hiệu thời trang nữ theo phong cách Minimalist & Korean Style được yêu thích hàng đầu tại Việt Nam, nơi các cô gái 18–28 tuổi luôn tìm thấy trang phục phù hợp nhất cho giảng đường, văn phòng và cuộc sống thường nhật.
            </p>
          </div>

          <div className="bg-[#E9C6CB]/30 border border-[#A68B78]/15 p-8 sm:p-10 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Sứ mệnh</p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#4A3D3B]">
              Đơn giản hóa việc mặc đẹp mỗi ngày
            </h2>
            <p className="text-sm text-[#4A3D3B]/80 leading-relaxed pt-2">
              Mang đến những thiết kế nữ tính, thanh lịch, dễ phối với chất liệu chỉn chu và mức giá dễ tiếp cận, giúp phái đẹp tiết kiệm thời gian chọn đồ mỗi sáng và tự tin tỏa sáng bằng chính cá tính của mình.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-[#FAF6F1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">Kim chỉ nam sáng tạo</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#4A3D3B] mt-1.5">
              Giá trị cốt lõi của CHẠM GU
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val) => (
              <div key={val.title} className="bg-white border border-[#A68B78]/15 p-6 space-y-3">
                <span className="font-display text-2xl text-[#A68B78] block">{val.index}</span>
                <h3 className="font-display text-xl text-[#4A3D3B]">{val.title}</h3>
                <p className="text-sm text-[#4A3D3B]/80 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'Tất cả' })}
              className="inline-flex items-center gap-2 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors cursor-pointer"
            >
              <span>Khám phá bộ sưu tập ngay</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
