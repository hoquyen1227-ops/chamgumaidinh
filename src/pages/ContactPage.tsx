import React, { useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { trackMarketingEvent } from '../utils/tracking';

interface ContactPageProps {
  onShowToast: (msg: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onShowToast }) => {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState('Tư vấn chọn size');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) {
      onShowToast('Vui lòng điền đầy đủ thông tin để CHẠM GU hỗ trợ nàng nhanh nhất.');
      return;
    }
    trackMarketingEvent('Lead', { content_name: `Contact - ${topic}` });
    setSubmitted(true);
    onShowToast('Đã gửi yêu cầu tư vấn! Đội ngũ CHẠM GU sẽ liên hệ lại với nàng sớm nhất.');
    setName('');
    setContactInfo('');
    setMessage('');
  };

  return (
    <div className="bg-[#FAF6F1] py-12 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-[#A68B78]">
            Kết nối cùng CHẠM GU
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#4A3D3B] mt-2">
            Liên hệ & Tư vấn phong cách
          </h1>
          <p className="text-sm sm:text-base text-[#4A3D3B]/80 mt-3 leading-relaxed">
            Nàng cần hỗ trợ chọn kích cỡ, phối đồ cho buổi hẹn quan trọng hay thông tin đơn hàng? Hãy để lại lời nhắn hoặc ghé thăm showroom của chúng mình.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information */}
          <div className="lg:col-span-5 bg-white border border-[#A68B78]/15 p-7 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl text-[#4A3D3B] pb-3 border-b border-[#F5EDE3]">
              Thông tin cửa hàng
            </h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin size={18} className="text-[#A68B78] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#4A3D3B]">Địa chỉ showroom (Thông tin mẫu giả định)</p>
                  <p className="text-[#4A3D3B]/80 mt-0.5">
                    128 Đường Thảo Điền, Phường Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail size={18} className="text-[#A68B78] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#4A3D3B]">Email liên hệ</p>
                  <p className="text-[#A68B78] italic mt-0.5">
                    (Chưa cập nhật — đang để trống theo cấu hình hiện tại)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone size={18} className="text-[#A68B78] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#4A3D3B]">Số điện thoại</p>
                  <p className="text-[#A68B78] italic mt-0.5">
                    (Chưa cập nhật — đang để trống theo cấu hình hiện tại)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock size={18} className="text-[#A68B78] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-[#4A3D3B]">Giờ mở cửa dự kiến</p>
                  <p className="text-[#4A3D3B]/80 mt-0.5">09:30 – 21:30 (Thứ Hai – Chủ Nhật)</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F5EDE3]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#A68B78] font-semibold mb-3">
                Kênh mạng xã hội chính thức
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-medium bg-[#FAF6F1] hover:bg-[#E9C6CB]/50 text-[#4A3D3B] border border-[#A68B78]/20 transition-colors"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-medium bg-[#FAF6F1] hover:bg-[#E9C6CB]/50 text-[#4A3D3B] border border-[#A68B78]/20 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://www.tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-medium bg-[#FAF6F1] hover:bg-[#E9C6CB]/50 text-[#4A3D3B] border border-[#A68B78]/20 transition-colors"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>

          {/* Consultation Form */}
          <div className="lg:col-span-7 bg-white border border-[#A68B78]/15 p-7 sm:p-8">
            <h2 className="font-display text-2xl text-[#4A3D3B] pb-3 border-b border-[#F5EDE3]">
              Gửi lời nhắn & Yêu cầu tư vấn
            </h2>

            {submitted ? (
              <div className="mt-6 bg-[#FAF6F1] border border-[#A68B78]/25 p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#4A3D3B] font-semibold">
                  <Check size={18} className="text-[#A68B78]" />
                  <span>Đã tiếp nhận thông tin tư vấn!</span>
                </div>
                <p className="text-sm text-[#4A3D3B]/80 leading-relaxed">
                  Cảm ơn nàng đã liên hệ CHẠM GU. Stylist của tụi mình sẽ phản hồi yêu cầu của bạn trong thời gian sớm nhất.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#4A3D3B] underline underline-offset-4 cursor-pointer"
                >
                  Gửi thêm yêu cầu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-name" className="block text-xs font-medium text-[#4A3D3B] mb-1.5">
                      Họ và tên *
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tên của nàng"
                      className="w-full border border-[#A68B78]/30 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A3D3B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="ct-contact" className="block text-xs font-medium text-[#4A3D3B] mb-1.5">
                      Số điện thoại hoặc Email liên hệ lại *
                    </label>
                    <input
                      id="ct-contact"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="SĐT / Zalo / Email"
                      className="w-full border border-[#A68B78]/30 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A3D3B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ct-topic" className="block text-xs font-medium text-[#4A3D3B] mb-1.5">
                    Nàng cần hỗ trợ về
                  </label>
                  <select
                    id="ct-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full border border-[#A68B78]/30 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#4A3D3B]"
                  >
                    <option value="Tư vấn chọn size">Tư vấn chọn size theo số đo</option>
                    <option value="Gợi ý phối đồ">Gợi ý phối đồ đi làm / đi chơi</option>
                    <option value="Hỗ trợ đơn hàng">Kiểm tra & hỗ trợ đơn hàng</option>
                    <option value="Hợp tác thương hiệu">Hợp tác KOC / Truyền thông</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ct-msg" className="block text-xs font-medium text-[#4A3D3B] mb-1.5">
                    Nội dung chi tiết *
                  </label>
                  <textarea
                    id="ct-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ví dụ: Mình cao 1m58, nặng 48kg muốn hỏi size quần suông nâu mocha..."
                    className="w-full border border-[#A68B78]/30 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A3D3B]"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white text-xs font-semibold uppercase tracking-[0.14em] px-8 py-3.5 transition-colors cursor-pointer"
                >
                  Gửi yêu cầu tư vấn
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
