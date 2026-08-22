import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Check, X, Clock } from 'lucide-react';

export const AdminWithdrawals: React.FC = () => {
  const { globalWithdrawals, adminUpdateWithdrawal } = useAuth();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">STT</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">TTTK (Tên / Email)</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">SĐT</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Ngân Hàng</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">STK</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Chủ TK</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right whitespace-nowrap">Số Tiền (VNĐ)</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center whitespace-nowrap">Hành Động</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {globalWithdrawals.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-4 py-12 text-center text-slate-400 text-sm font-medium">
                Chưa có yêu cầu rút tiền nào.
              </td>
            </tr>
          ) : (
            globalWithdrawals.map((gw, idx) => (
              <tr key={gw.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-4 text-sm font-bold text-slate-500">{idx + 1}</td>
                <td className="px-4 py-4">
                  <div className="text-sm font-bold text-slate-900">{gw.userName}</div>
                  <div className="text-xs text-slate-500">{gw.userEmail}</div>
                </td>
                <td className="px-4 py-4 text-sm font-mono text-slate-700">{gw.userPhone || 'N/A'}</td>
                <td className="px-4 py-4 text-sm font-bold text-[#0068FF]">{gw.bankName}</td>
                <td className="px-4 py-4 text-sm font-mono text-slate-700">{gw.accountNumber}</td>
                <td className="px-4 py-4 text-sm font-bold text-slate-700 uppercase">{gw.accountName}</td>
                <td className="px-4 py-4 text-sm font-black text-orange-600 text-right">
                  {gw.amount.toLocaleString('vi-VN')}
                </td>
                <td className="px-4 py-4">
                  {gw.status === 'pending' ? (
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => adminUpdateWithdrawal(gw.id, 'success')}
                        className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" /> Duyệt
                      </button>
                      <button
                        onClick={() => adminUpdateWithdrawal(gw.id, 'failed')}
                        className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" /> Từ chối
                      </button>
                    </div>
                  ) : gw.status === 'success' ? (
                    <div className="flex justify-center">
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-max">
                        <Check className="w-3 h-3" /> Thành công
                      </span>
                    </div>
                  ) : (
                    <div className="flex justify-center">
                      <span className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-max">
                        <X className="w-3 h-3" /> Đã từ chối
                      </span>
                    </div>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
