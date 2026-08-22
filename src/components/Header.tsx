import React, { useState, useRef, useEffect } from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Bell, 
  User, 
  Shield, 
  LogOut, 
  ChevronDown, 
  Menu, 
  Eye, 
  EyeOff, 
  CheckCheck, 
  CreditCard
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onOpenSidebar: () => void;
  onNavigate: (tab: string) => void;
  onOpenProfile: (tab?: 'info' | 'security') => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenSidebar, 
  onNavigate, 
  onOpenProfile,
  activeTab
}) => {
  const { user, notifications, logout, markNotificationAsRead } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [hideBalance, setHideBalance] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getPageTitle = () => {
    switch (activeTab) {
      case 'overview': return 'Tổng Quan Tài Khoản';
      case 'earn_affiliate':
      case 'earn': return 'Tiếp Thị Liên Kết';
      case 'withdraw': return 'Rút Tiền & Ngân Hàng';

      case 'services': return 'Dịch Vụ Khác';
      case 'free_qr': return 'Tạo Mã QR Tùy Chỉnh';
      case 'free_password': return 'Tạo Mật Khẩu Mạnh';
      case 'history': return 'Lịch Sử Giao Dịch';
      default: return 'Bảng Điều Khiển';
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 md:px-6 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-xs font-sans">
      
      {/* Left: Mobile hamburger + Page Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="p-2 -ml-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-100 md:hidden transition-colors"
          aria-label="Mở menu điều hướng"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-base font-black text-slate-900 tracking-tight">
            {getPageTitle()}
          </h1>
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Hệ thống trực tuyến 24/7</span>
          </div>
        </div>
      </div>

      {/* Right: Balance + Rút tiền + Notifications + Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        
        {/* Balance Display: "Số dư: 0 VNĐ bên cạnh profile" */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 bg-orange-50 border border-orange-200/80 rounded-2xl shadow-xs">
          <div className="w-7 h-7 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
            <Wallet className="w-4 h-4" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase font-bold tracking-wider text-orange-800">
                Số Dư:
              </span>
              <button 
                type="button"
                onClick={() => setHideBalance(!hideBalance)}
                className="text-orange-400 hover:text-orange-600 transition-colors"
                title={hideBalance ? "Hiện số dư" : "Ẩn số dư"}
              >
                {hideBalance ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              </button>
            </div>
            <div className="text-xs sm:text-sm font-black text-orange-600 font-mono tracking-tight">
              {hideBalance ? '•••••••• VNĐ' : `${(user?.balance || 0).toLocaleString('vi-VN')} VNĐ`}
            </div>
          </div>
        </div>

        {/* Quick Withdraw Button */}
        <button
          type="button"
          onClick={() => onNavigate('withdraw')}
          className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 bg-orange-500 hover:bg-orange-600 rounded-xl text-xs font-bold text-white transition-all shadow-xs active:scale-95"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
          <span>Rút Tiền</span>
        </button>

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-all"
            aria-label="Thông báo hệ thống"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-orange-500 rounded-full animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-bold text-slate-900">Thông báo</span>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 text-[10px] bg-orange-100 text-orange-800 rounded-full font-bold">
                      {unreadCount} mới
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => notifications.forEach(n => markNotificationAsRead(n.id))}
                    className="text-[11px] text-slate-500 hover:text-orange-600 font-semibold flex items-center gap-1"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Đọc tất cả</span>
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-500">
                    Không có thông báo mới
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => markNotificationAsRead(notif.id)}
                      className={`p-3.5 text-left cursor-pointer transition-colors ${
                        notif.read ? 'bg-white hover:bg-slate-50' : 'bg-orange-50/50 hover:bg-orange-50/80 border-l-3 border-orange-500'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-900">{notif.title}</span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {new Date(notif.timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{notif.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown (Ấn vào hiện: Thông tin cá nhân, Mật khẩu và bảo mật, Rút tiền, Nạp tiền) */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 transition-all text-slate-800"
          >
            <div className="w-7 h-7 rounded-xl bg-orange-500 text-white flex items-center justify-center font-black text-xs uppercase shadow-xs">
              {user?.displayName ? user.displayName.charAt(0) : 'U'}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-bold text-slate-900 truncate max-w-[120px]">
                {user?.displayName || 'Thành viên'}
              </div>
              <div className="text-[10px] text-slate-400 font-medium truncate max-w-[120px]">
                {user?.email || 'Thành viên MMO'}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-3 mb-1 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-xs font-bold text-slate-900 truncate">{user?.displayName || 'Tài khoản MMO'}</div>
                <div className="text-[11px] text-slate-500 truncate">{user?.email || 'Chưa cập nhật email'}</div>
                <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Mã giới thiệu:</span>
                  <span className="font-mono font-bold text-orange-600">{user?.referralCode || 'NX888'}</span>
                </div>
              </div>

              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => { setShowProfileMenu(false); onOpenProfile('info'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors text-left"
                >
                  <User className="w-4 h-4 text-slate-400" />
                  <span>Thông tin cá nhân</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setShowProfileMenu(false); onOpenProfile('security'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors text-left"
                >
                  <Shield className="w-4 h-4 text-slate-400" />
                  <span>Mật khẩu và bảo mật</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setShowProfileMenu(false); onNavigate('withdraw'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors text-left"
                >
                  <CreditCard className="w-4 h-4 text-orange-500" />
                  <span>Rút tiền</span>
                </button>


                <div className="border-t border-slate-100 my-1"></div>

                <button
                  type="button"
                  onClick={() => { setShowProfileMenu(false); logout(); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
