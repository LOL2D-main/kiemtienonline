import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Lock, Unlock, Trash2, ShieldAlert } from 'lucide-react';

export const AdminUsers: React.FC = () => {
  const { globalUsers, adminUpdateUser } = useAuth();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">STT</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">Email / Tên</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">SĐT</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap text-right">Số Dư (VNĐ)</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap text-center">Vai Trò</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap text-center">Trạng Thái</th>
            <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-center whitespace-nowrap">Hành Động</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {globalUsers.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-4 py-12 text-center text-slate-400 text-sm font-medium">
                Chưa có người dùng nào trên hệ thống.
              </td>
            </tr>
          ) : (
            globalUsers.map((u, idx) => (
              <tr key={u.uid} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-4 text-sm font-bold text-slate-500">{idx + 1}</td>
                <td className="px-4 py-4">
                  <div className="text-sm font-bold text-slate-900">{u.displayName || 'Người dùng ẩn danh'}</div>
                  <div className="text-xs text-slate-500">{u.email}</div>
                </td>
                <td className="px-4 py-4 text-sm font-mono text-slate-700">{u.phone || 'N/A'}</td>
                <td className="px-4 py-4 text-sm font-black text-orange-600 text-right">
                  {u.balance.toLocaleString('vi-VN')}
                </td>
                <td className="px-4 py-4 text-center">
                  {u.role === 'admin' ? (
                    <span className="px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-md text-[10px] font-bold uppercase tracking-wider w-max">
                      Admin
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-md text-[10px] font-bold uppercase tracking-wider w-max">
                      User
                    </span>
                  )}
                </td>
                <td className="px-4 py-4 text-center">
                  {u.isLocked ? (
                    <span className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 w-max mx-auto">
                      <Lock className="w-3 h-3" /> Bị Khóa
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 w-max mx-auto">
                      <Unlock className="w-3 h-3" /> Hoạt động
                    </span>
                  )}
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-center gap-2">
                    {u.role !== 'admin' && (
                      <>
                        <button
                          onClick={() => adminUpdateUser(u.uid, u.isLocked ? 'unlock' : 'lock')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap ${
                            u.isLocked 
                              ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200' 
                              : 'bg-amber-50 text-amber-600 hover:bg-amber-100 border border-amber-200'
                          }`}
                        >
                          {u.isLocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                          {u.isLocked ? 'Mở Khóa' : 'Khóa'}
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Bạn có chắc chắn muốn xóa người dùng ${u.email}? Hành động này không thể hoàn tác.`)) {
                              adminUpdateUser(u.uid, 'delete');
                            }
                          }}
                          className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Xóa
                        </button>
                      </>
                    )}
                    {u.role === 'admin' && (
                      <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                        <ShieldAlert className="w-3 h-3" /> Quản trị viên
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
