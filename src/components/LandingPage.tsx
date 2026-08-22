import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  CreditCard, 
  Lock, 
  ChevronRight, 
  Building2, 
  Bot,
  Sparkles
} from 'lucide-react';
import { AIBrainIcon, AIShieldIcon } from './Icons';
import { LIVE_PAYOUTS_FEED, VN_BANKS } from '../data/mockData';

interface LandingPageProps {
  onOpenAuth: (mode?: 'login' | 'register') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenAuth }) => {
  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-orange-100 selection:text-orange-900 font-sans">
      
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <img src="/assets/logo.png" alt="Nexus Logo" className="h-10 object-contain" />
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600">
            <a href="#features" className="hover:text-orange-600 transition-colors">Tiếp Thị Ngân Hàng & AI</a>
            <a href="#payouts" className="hover:text-orange-600 transition-colors">Bảng Chi Trả</a>
            <a href="#banks" className="hover:text-orange-600 transition-colors">Ngân Hàng Hỗ Trợ</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
            >
              Đăng Nhập
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="px-5 py-2 text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-xl shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <span>Kiếm Tiền Ngay</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </header>

      {/* Hero Section with spacious title */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 overflow-hidden bg-gradient-to-b from-white via-orange-50/20 to-slate-50 border-b border-slate-200/80">
        
        {/* Soft Orange ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-orange-200/40 via-amber-100/50 to-orange-100/30 blur-[130px] pointer-events-none rounded-full" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>Nền Tảng Tiếp Thị Liên Kết Ngân Hàng & Tài Khoản AI</span>
          </div>

          {/* Spacious main headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.35] sm:leading-[1.4] md:leading-[1.35] max-w-4xl mx-auto">
            Kiếm Thu Nhập Thụ Động <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
              Rút Tiền 24/7 Về Mọi Ngân Hàng
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Nhận hoa hồng cao từ 50.000đ đến 150.000đ cho mỗi lượt mở tài khoản ngân hàng và tài khoản AI chính chủ. Rút tiền nhanh 24/7 về Vietcombank, MB, Techcombank.
          </p>

          {/* Major CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-black text-base rounded-2xl shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-3 active:scale-95 group"
            >
              <span>Kiếm Tiền Ngay</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="w-full sm:w-auto px-7 py-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-orange-500" />
              <span>Đăng Nhập Tài Khoản</span>
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500" />
              <span>Miễn phí tham gia 100%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-orange-500" />
              <span>Rút tiền tối thiểu từ 50.000 VNĐ</span>
            </div>
            <div className="flex items-center gap-1.5">
              <AIShieldIcon className="w-4 h-4 text-orange-500" />
              <span>Bảo mật dữ liệu chuẩn ngân hàng</span>
            </div>
          </div>

          {/* Live stats */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="text-2xl md:text-3xl font-black text-orange-600 font-mono">58,420+</div>
              <div className="text-xs font-medium text-slate-500 mt-1">Thành viên tham gia</div>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="text-2xl md:text-3xl font-black text-amber-600 font-mono">4.85 Tỷ+</div>
              <div className="text-xs font-medium text-slate-500 mt-1">VNĐ đã chi trả</div>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="text-2xl md:text-3xl font-black text-emerald-600 font-mono">30 Giây</div>
              <div className="text-xs font-medium text-slate-500 mt-1">Tốc độ duyệt rút tiền</div>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <div className="text-2xl md:text-3xl font-black text-blue-600 font-mono">4.9 / 5</div>
              <div className="text-xs font-medium text-slate-500 mt-1">Đánh giá uy tín</div>
            </div>
          </div>

        </div>
      </section>

      {/* Main Focus: Tiếp Thị Ngân Hàng & Tiếp Thị AI */}
      <section id="features" className="py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Hai Danh Mục Tiếp Thị Trọng Tâm
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
              Mô Hình Tiếp Thị Liên Kết Trả Thưởng Cao
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Chia sẻ liên kết mở tài khoản ngân hàng và tài khoản AI để nhận hoa hồng tức thì.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Bank affiliate */}
            <div className="p-7 rounded-3xl bg-orange-50/40 border border-orange-200 hover:bg-white hover:border-orange-300 transition-all shadow-xs group">
              <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-4 shadow-sm">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">1. Tiếp Thị Ngân Hàng</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Giới thiệu người dùng mở tài khoản eKYC các ngân hàng lớn: MB Bank, K-Bank, VPBank, Techcombank với mức hoa hồng từ 65.000đ - 110.000đ mỗi lượt mở app thành công.
              </p>
              <div className="text-xs font-bold text-orange-600 flex items-center gap-1">
                <span>Duyệt hoa hồng tự động 24/7</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* AI affiliate */}
            <div className="p-7 rounded-3xl bg-amber-50/40 border border-amber-200 hover:bg-white hover:border-amber-300 transition-all shadow-xs group">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center mb-4 shadow-sm">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">2. Tiếp Thị Tài Khoản AI</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Chia sẻ liên kết kích hoạt và nâng cấp các tài khoản AI phổ biến: ChatGPT Plus, Claude 3.5 Sonnet Pro, Canva Pro, Midjourney AI với hoa hồng lên tới 85.000đ / đơn.
              </p>
              <div className="text-xs font-bold text-amber-600 flex items-center gap-1">
                <span>Nhu cầu thị trường cực cao</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Live Payouts Feed */}
      <section id="payouts" className="py-16 bg-slate-50/80 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
                <span>Dòng Tiền Trực Tuyến</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                Lịch Sử Rút Tiền Gần Đây
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="text-xs font-bold text-orange-600 hover:underline flex items-center gap-1"
            >
              <span>Tham gia ngay để nhận hoa hồng</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {LIVE_PAYOUTS_FEED.map((item, idx) => (
              <div key={idx} className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-xs">
                    <CreditCard className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">{item.user}</div>
                    <div className="text-[10px] text-slate-500">{item.bank}</div>
                  </div>
                </div>
                <div className="text-xs font-black font-mono text-orange-600">
                  +{item.amount.toLocaleString('vi-VN')} đ
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Supported Banks */}
      <section id="banks" className="py-12 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
            Hỗ Trợ Thanh Toán Rút Tiền Về Hơn 30+ Ngân Hàng & Ví Điện Tử Tại Việt Nam
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {VN_BANKS.map((b) => (
              <div key={b.code} className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-2 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                <span>{b.shortName}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 bg-white text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/assets/logo.png" alt="Nexus Logo" className="h-5 object-contain" />
            <span>© 2026. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-medium">
            <span className="hover:text-slate-900 cursor-pointer">Điều khoản dịch vụ</span>
            <span>•</span>
            <span className="hover:text-slate-900 cursor-pointer">Chính sách bảo mật</span>
          </div>
        </div>
      </footer>

    </div>
  );
};
