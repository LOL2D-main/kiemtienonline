import React from 'react';
import { 
  Wallet, 
  TrendingUp, 
  ArrowUpRight, 
  Coins, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  Users, 
  Activity,
  CreditCard,
  Building2,
  Bot
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface OverviewPageProps {
  onNavigate: (tab: string) => void;
  onOpenBankModal: () => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({ onNavigate, onOpenBankModal }) => {
  const { user, tasks, transactions, bankAccounts } = useAuth();

  const completedTasksCount = tasks.filter(t => t.completed).length;
  const pendingTasks = tasks.filter(t => !t.completed).slice(0, 4);

  return (
    <div className="space-y-6 font-sans">
      
      {/* Welcome Banner */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-lg shadow-orange-500/15 overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold">
              <span>HỆ THỐNG TIẾP THỊ LIÊN KẾT ĐANG HOẠT ĐỘNG</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              Xin chào, {user?.displayName || 'Thành Viên'}!
            </h2>
            <p className="text-xs sm:text-sm text-orange-100 mt-1 max-w-xl">
              Chào mừng bạn đến với hệ thống tiếp thị mở tài khoản ngân hàng và tài khoản AI. Lấy link tiếp thị ngay để gia tăng thu nhập.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('earn_affiliate')}
              className="px-5 py-3 bg-white hover:bg-orange-50 text-orange-600 font-black text-xs sm:text-sm rounded-2xl shadow-md transition-all flex items-center gap-2 active:scale-95"
            >
              <Coins className="w-4 h-4 fill-current" />
              <span>Tiếp Thị Liên Kết Ngay</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Balance */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:border-orange-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Số Dư Khả Dụng</span>
            <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-orange-600 font-mono tracking-tight">
            {(user?.balance || 0).toLocaleString('vi-VN')} đ
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            <span>Rút tiền 24/7</span>
            <button 
              onClick={() => onNavigate('withdraw')} 
              className="text-orange-600 hover:underline font-bold flex items-center gap-0.5"
            >
              <span>Rút ngay</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Card 2: Total Earned */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:border-amber-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tổng Hoa Hồng</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600 font-mono tracking-tight">
            {(user?.totalEarned || 0).toLocaleString('vi-VN')} đ
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            <span>Đã hoàn thành</span>
            <span className="text-slate-900 font-bold">{completedTasksCount} lượt tiếp thị</span>
          </div>
        </div>

        {/* Card 3: Total Withdrawn */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Đã Rút Về Bank</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600 font-mono tracking-tight">
            {(user?.totalWithdrawn || 0).toLocaleString('vi-VN')} đ
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            <span>Ngân hàng</span>
            <span className="text-slate-900 font-bold">{bankAccounts.length} đã liên kết</span>
          </div>
        </div>

        {/* Card 4: Referral Code */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:border-blue-300 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mã Giới Thiệu</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-blue-600 font-mono tracking-wider">
            {user?.referralCode || 'NX888'}
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            <span>Trạng thái</span>
            <span className="text-emerald-600 font-bold">Kích hoạt</span>
          </div>
        </div>

      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Featured Tasks */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Bank linking alert if not linked */}
          {bankAccounts.length === 0 && (
            <div className="p-5 rounded-3xl bg-orange-50 border border-orange-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-orange-950">Chưa liên kết tài khoản ngân hàng</h4>
                  <p className="text-[11px] text-orange-800">Liên kết số tài khoản để sẵn sàng nhận tiền rút 24/7 về Vietcombank, MB, Techcombank...</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenBankModal}
                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-xs transition-all shrink-0"
              >
                Liên Kết Ngay
              </button>
            </div>
          )}

          {/* Empty Space for Future Features or just keep Bank Linking Alert */}

        </div>

        {/* Right 1 Col: Recent Activities */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-500" />
                <h3 className="text-sm font-bold text-slate-900">Biến Động Gần Đây</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('history')}
                className="text-[11px] text-slate-500 hover:text-slate-900 font-semibold"
              >
                Xem tất cả
              </button>
            </div>

            <div className="space-y-3">
              {transactions.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-400">
                  Chưa có giao dịch nào phát sinh. Hãy bắt đầu tiếp thị để nhận hoa hồng!
                </div>
              ) : (
                transactions.slice(0, 5).map((tx) => (
                  <div key={tx.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-xl flex items-center justify-center ${
                        tx.amount > 0 ? 'bg-orange-100 text-orange-600' : 'bg-red-100 text-red-700'
                      }`}>
                        {tx.amount > 0 ? <Coins className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 truncate max-w-[130px]">{tx.description}</div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {new Date(tx.timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>

                    <div className={`text-xs font-black font-mono ${
                      tx.amount > 0 ? 'text-orange-600' : 'text-slate-700'
                    }`}>
                      {tx.amount > 0 ? `+${tx.amount.toLocaleString('vi-VN')}` : tx.amount.toLocaleString('vi-VN')} đ
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Thanh toán tự động bảo mật cao</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
