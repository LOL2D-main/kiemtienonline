import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Check, X, Clock } from 'lucide-react';

export const AdminTasks: React.FC = () => {
  const { globalTasks, adminUpdateTask } = useAuth();

  return (
    <div className="overflow-x-auto pb-4 custom-scrollbar">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">STT</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Tên User / Email</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">SĐT User</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Họ và tên KH (Đã Nhập Mã)</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Nhiệm Vụ</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Nền Tảng</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right whitespace-nowrap">Hoa Hồng (VNĐ)</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center whitespace-nowrap">Hành Động</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {globalTasks.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-4 py-12 text-center text-slate-400 text-sm font-medium">
                Chưa có yêu cầu duyệt nhiệm vụ nào.
              </td>
            </tr>
          ) : (
            globalTasks.map((gt, idx) => (
              <tr key={gt.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-4 text-sm font-bold text-slate-500">{idx + 1}</td>
                <td className="px-4 py-4">
                  <div className="text-sm font-bold text-slate-900">{gt.userName}</div>
                  <div className="text-xs text-slate-500">{gt.userEmail}</div>
                </td>
                <td className="px-4 py-4 text-sm font-mono text-slate-700 whitespace-nowrap">{gt.userPhone || 'N/A'}</td>
                <td className="px-4 py-4 text-sm font-bold text-indigo-600 whitespace-nowrap">{gt.submittedName || 'N/A'}</td>
                <td className="px-4 py-4 text-sm font-bold text-slate-900 max-w-[200px] truncate" title={gt.taskTitle}>{gt.taskTitle}</td>
                <td className="px-4 py-4 text-sm font-bold text-slate-700 whitespace-nowrap">{gt.platformName}</td>
                <td className="px-4 py-4 text-sm font-black text-emerald-600 text-right whitespace-nowrap">
                  +{gt.reward.toLocaleString('vi-VN')}
                </td>
                <td className="px-4 py-4">
                  {gt.status === 'pending' ? (
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => adminUpdateTask(gt.id, 'success')}
                        className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap"
                      >
                        <Check className="w-3.5 h-3.5" /> Thành công
                      </button>
                      <button
                        onClick={() => adminUpdateTask(gt.id, 'missing_code')}
                        className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap"
                      >
                        <X className="w-3.5 h-3.5" /> Lỗi mã
                      </button>
                    </div>
                  ) : gt.status === 'success' ? (
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-max">
                        <Check className="w-3 h-3" /> Đã trả thưởng
                      </span>
                      <button
                        onClick={() => adminUpdateTask(gt.id, 'missing_code')}
                        className="text-[10px] text-slate-400 hover:text-rose-500 underline transition-colors font-semibold"
                      >
                        Đổi thành: Lỗi mã
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-max">
                        <X className="w-3 h-3" /> Chưa nhập mã
                      </span>
                      <button
                        onClick={() => adminUpdateTask(gt.id, 'success')}
                        className="text-[10px] text-slate-400 hover:text-emerald-500 underline transition-colors font-semibold"
                      >
                        Đổi thành: Thành công
                      </button>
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
