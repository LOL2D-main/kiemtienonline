import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Coins, 
  CreditCard, 
  ShoppingBag, 
  History, 
  X, 
  ChevronDown, 
  ChevronRight,
  Share2,
  Building2,
  HeadphonesIcon,
  TrendingUp
} from 'lucide-react';
import { AIBrainIcon } from './Icons';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onNavigate,
  isOpenMobile,
  onCloseMobile
}) => {
  // Expand "Kiếm Tiền" sub-menu by default
  const [isEarnExpanded, setIsEarnExpanded] = useState(true);
  const [isServicesExpanded, setIsServicesExpanded] = useState(false);
  const [isFreeServicesExpanded, setIsFreeServicesExpanded] = useState(false);

  const handleSelect = (tabId: string) => {
    onNavigate(tabId);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 md:w-72 bg-white border-r border-slate-200/80 flex flex-col justify-between transition-transform duration-300 ease-in-out shadow-sm md:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top: Brand & Menu */}
        <div>
          {/* Logo Brand */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-slate-100 bg-white">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleSelect('overview')}>
              <img src="/assets/logo.png" alt="Nexus Logo" className="h-10 object-contain" />
            </div>

            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg md:hidden"
              aria-label="Đóng menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5 font-sans">
            <div className="px-3 pb-2 text-[11px] font-black text-slate-400 uppercase tracking-wider">
              Bảng Điều Khiển
            </div>

            {/* 1. Tổng Quan */}
            <button
              type="button"
              onClick={() => handleSelect('overview')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'overview'
                  ? 'bg-orange-50 text-orange-600 border border-orange-200/80 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-colors ${
                activeTab === 'overview' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
              }`}>
                <LayoutDashboard className="w-4 h-4" />
              </div>
              <span>Tổng Quan</span>
            </button>

            {/* 2. Kiếm Tiền (Accordion with sub-items like Image 1) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setIsEarnExpanded(!isEarnExpanded)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab.startsWith('earn')
                    ? 'bg-orange-50 text-orange-600 border border-orange-200/80'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-xl transition-colors ${
                    activeTab.startsWith('earn') ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <Coins className="w-4 h-4" />
                  </div>
                  <span>Kiếm Tiền</span>
                </div>
                {isEarnExpanded ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {/* Sub-items dropdown */}
              {isEarnExpanded && (
                <div className="pl-6 pr-2 py-1.5 space-y-1 animate-in fade-in duration-150">
                  <button
                    type="button"
                    onClick={() => handleSelect('earn_bank')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'earn_bank'
                        ? 'bg-orange-100/60 text-orange-700 font-extrabold border-l-3 border-orange-500'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                    <span>Tiếp Thị Ngân Hàng</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelect('earn_ai')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'earn_ai'
                        ? 'bg-orange-100/60 text-orange-700 font-extrabold border-l-3 border-orange-500'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                    <span>Tiếp Thị Tài Khoản AI</span>
                  </button>
                </div>
              )}
            </div>

            {/* 3. Dịch Vụ Khác */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setIsServicesExpanded(!isServicesExpanded)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab.startsWith('services')
                    ? 'bg-orange-50 text-orange-600 border border-orange-200/80'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-xl transition-colors ${
                    activeTab.startsWith('services') ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <span>Dịch Vụ Khác</span>
                </div>
                {isServicesExpanded ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {/* Sub-items dropdown */}
              {isServicesExpanded && (
                <div className="pl-6 pr-2 py-1.5 space-y-1 animate-in fade-in duration-150">
                  <button
                    type="button"
                    onClick={() => handleSelect('services_accounts')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'services_accounts'
                        ? 'bg-orange-100/60 text-orange-700 font-extrabold border-l-3 border-orange-500'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    <span>Tài Khoản AI</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelect('services_tools')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'services_tools'
                        ? 'bg-orange-100/60 text-orange-700 font-extrabold border-l-3 border-orange-500'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                    <span>Tool Tự Động Hóa</span>
                  </button>
                </div>
              )}
            </div>

            {/* 4. Dịch Vụ Miễn Phí */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setIsFreeServicesExpanded(!isFreeServicesExpanded)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                  activeTab.startsWith('free')
                    ? 'bg-orange-50 text-orange-600 border border-orange-200/80'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-xl transition-colors ${
                    activeTab.startsWith('free') ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <Share2 className="w-4 h-4" />
                  </div>
                  <span>Dịch Vụ Miễn Phí</span>
                </div>
                {isFreeServicesExpanded ? (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                )}
              </button>

              {/* Sub-items dropdown */}
              {isFreeServicesExpanded && (
                <div className="pl-6 pr-2 py-1.5 space-y-1 animate-in fade-in duration-150">
                  <button
                    type="button"
                    onClick={() => handleSelect('free_qr')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'free_qr'
                        ? 'bg-orange-100/60 text-orange-700 font-extrabold border-l-3 border-orange-500'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>Tạo Mã QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelect('free_password')}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTab === 'free_password'
                        ? 'bg-orange-100/60 text-orange-700 font-extrabold border-l-3 border-orange-500'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                    <span>Tạo Mật Khẩu Mạnh</span>
                  </button>
                </div>
              )}
            </div>

            {/* 4. Lịch Sử Giao Dịch */}
            <button
              type="button"
              onClick={() => handleSelect('history')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'history'
                  ? 'bg-orange-50 text-orange-600 border border-orange-200/80 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-colors ${
                activeTab === 'history' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
              }`}>
                <History className="w-4 h-4" />
              </div>
              <span>Lịch Sử Giao Dịch</span>
            </button>
          </nav>
        </div>

        {/* Bottom: CSKH */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 font-sans">
          <div className="flex items-center justify-between px-3 py-2.5 bg-white rounded-2xl border border-slate-200 text-xs text-slate-600 shadow-xs">
            <div className="flex items-center gap-2">
              <HeadphonesIcon className="w-4 h-4 text-orange-500" />
              <span className="font-semibold">Hỗ trợ CSKH 24/7</span>
            </div>
            <div className="flex items-center gap-1 text-orange-600 font-bold text-[11px]">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Online</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
