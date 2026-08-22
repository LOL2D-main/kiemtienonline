import React, { useState } from 'react';
import { 
  History, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  CheckCircle2, 
  Coins,
  ShoppingBag
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Transaction } from '../types';

export const HistoryPage: React.FC = () => {
  const { transactions } = useAuth();
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesType = filterType === 'all' || tx.type === filterType;
    const matchesSearch = tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (tx.txCode && tx.txCode.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'withdraw':
        return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      case 'deposit':
        return <ArrowDownLeft className="w-4 h-4 text-blue-600" />;
      case 'task_reward':
        return <Coins className="w-4 h-4 text-orange-500" />;
      case 'service_purchase':
        return <ShoppingBag className="w-4 h-4 text-purple-600" />;
      default:
        return <Coins className="w-4 h-4 text-slate-500" />;
    }
  };

  const getTypeText = (type: Transaction['type']) => {
    switch (type) {
      case 'withdraw': return 'Rút tiền';
      case 'deposit': return 'Nạp tiền';
      case 'task_reward': return 'Hoa hồng tiếp thị';
      case 'service_purchase': return 'Mua dịch vụ';
      default: return 'Giao dịch';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
            <History className="w-4 h-4" />
            <span>Sao Kê Minh Bạch</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">Lịch Sử Giao Dịch</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Theo dõi dòng tiền chi tiết: nhận hoa hồng tiếp thị, rút tiền về ngân hàng.
          </p>
        </div>

        <div className="text-xs font-bold text-slate-600 bg-orange-50 px-4 py-2 rounded-2xl border border-orange-200">
          Tổng giao dịch: <span className="font-mono text-orange-600 font-black">{transactions.length}</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
              filterType === 'all' ? 'bg-orange-500 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            Tất Cả
          </button>
          <button
            onClick={() => setFilterType('task_reward')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
              filterType === 'task_reward' ? 'bg-orange-500 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            Hoa Hồng Tiếp Thị
          </button>
          <button
            onClick={() => setFilterType('withdraw')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
              filterType === 'withdraw' ? 'bg-orange-500 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
          >
            Rút Tiền
          </button>
        </div>

        <div className="relative min-w-[240px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Tìm theo nội dung, mã GD..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500 shadow-xs"
          />
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        {filteredTransactions.length === 0 ? (
          <div className="py-16 text-center text-xs text-slate-400">
            Không tìm thấy giao dịch nào phù hợp với bộ lọc.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredTransactions.map((tx) => (
              <div key={tx.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                    {getTransactionIcon(tx.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-900">{tx.description}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                        {getTypeText(tx.type)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-400 font-mono">
                      <span>{new Date(tx.timestamp).toLocaleString('vi-VN')}</span>
                      {tx.txCode && (
                        <>
                          <span>•</span>
                          <span>Mã GD: {tx.txCode}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="text-right">
                    <div className={`text-sm sm:text-base font-black font-mono ${
                      tx.amount > 0 ? 'text-orange-600' : 'text-slate-800'
                    }`}>
                      {tx.amount > 0 ? `+${tx.amount.toLocaleString('vi-VN')}` : tx.amount.toLocaleString('vi-VN')} VNĐ
                    </div>
                    {tx.status === 'completed' && (
                      <div className="text-[10px] text-emerald-700 font-bold flex items-center gap-1 sm:justify-end">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Thành công</span>
                      </div>
                    )}
                    {tx.status === 'pending' && (
                      <div className="text-[10px] text-amber-700 font-bold flex items-center gap-1 sm:justify-end">
                        <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                        <span>Đang xử lý</span>
                      </div>
                    )}
                    {tx.status === 'rejected' && (
                      <div className="text-[10px] text-rose-700 font-bold flex items-center gap-1 sm:justify-end">
                        <span className="text-rose-500 text-sm leading-none">✕</span>
                        <span>Đã từ chối / Hủy</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
