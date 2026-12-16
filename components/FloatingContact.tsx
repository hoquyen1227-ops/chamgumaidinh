import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

interface FloatingContactProps {
  onShowToast: (msg: string) => void;
}

export const FloatingContact: React.FC<FloatingContactProps> = ({ onShowToast }) => {
  const [openChannel, setOpenChannel] = useState<'messenger' | 'zalo' | null>(null);
  const [message, setMessage] = useState('');

  const handleSendQuickMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onShowToast(
      `Đã gửi lời nhắn qua ${openChannel === 'zalo' ? 'Zalo OA' : 'Messenger'} CHẠM GU. Stylist sẽ phản hồi nàng trong ít phút!`
    );
    setMessage('');
    setOpenChannel(null);
  };

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5">
      {openChannel && (
        <div className="w-72 sm:w-80 bg-white border border-[#A68B78]/25 shadow-xl p-4 mb-1">
          <div className="flex items-center justify-between pb-2.5 border-b border-[#F5EDE3]">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#A68B78]">
                {openChannel === 'zalo' ? 'Tư vấn qua Zalo' : 'Tư vấn qua Messenger'}
              </p>
              <p className="text-sm font-semibold text-[#4A3D3B]">CHẠM GU Stylist</p>
            </div>
            <button
              type="button"
              onClick={() => setOpenChannel(null)}
              aria-label="Đóng khung chat"
              className="p-1 text-[#A68B78] hover:text-[#4A3D3B] cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
          <p className="text-xs text-[#4A3D3B]/80 mt-3 leading-relaxed">
            Nàng cần tư vấn chọn size theo chiều cao/cân nặng hoặc gợi ý phối đồ? Nhắn ngay cho tụi mình nhé!
          </p>
          <form onSubmit={handleSendQuickMessage} className="mt-3 flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ví dụ: Tư vấn size đầm..."
              className="flex-1 min-w-0 border border-[#A68B78]/30 px-2.5 py-2 text-xs text-[#4A3D3B] focus:outline-none focus:border-[#4A3D3B]"
            />
            <button
              type="submit"
              aria-label="Gửi tin nhắn tư vấn"
              className="bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white px-3 py-2 flex items-center justify-center cursor-pointer"
            >
              <Send size={13} />
            </button>
          </form>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpenChannel((prev) => (prev === 'zalo' ? null : 'zalo'))}
          aria-label="Liên hệ tư vấn qua Zalo"
          className="h-10 px-3.5 bg-white border border-[#A68B78]/35 shadow-md hover:bg-[#F5EDE3] text-[#4A3D3B] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <span className="font-bold text-[#0068FF]">Zalo</span>
        </button>
        <button
          type="button"
          onClick={() => setOpenChannel((prev) => (prev === 'messenger' ? null : 'messenger'))}
          aria-label="Liên hệ tư vấn qua Messenger"
          className="h-10 px-3.5 bg-[#4A3D3B] hover:bg-[#3A2F2D] text-white shadow-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <MessageCircle size={15} className="text-[#E9C6CB]" />
          <span>Messenger</span>
        </button>
      </div>
    </div>
  );
};
