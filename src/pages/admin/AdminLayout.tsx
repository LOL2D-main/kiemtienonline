import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { AdminWithdrawals } from './AdminWithdrawals';
import { AdminTasks } from './AdminTasks';
import { AdminUsers } from './AdminUsers';
import { LogOut, Wallet, CheckSquare, Shield, Users } from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'withdrawals' | 'tasks' | 'users'>('withdrawals');

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col md:flex-row antialiased font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 lg:w-72 bg-white border-r border-slate-200/80 flex flex-col md:fixed md:inset-y-0 z-40 relative">
        <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-100">
          <Shield className="w-6 h-6 text-orange-500" />
          <span className="font-black text-slate-900 text-lg tracking-tight">Admin Panel</span>
        </div>
        
        <div className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('withdrawals')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
              activeTab === 'withdrawals' 
                ? 'bg-orange-50 text-orange-600 border border-orange-200/80' 
                : 'text-slate-600 hover:bg-slate-50 border border-transparent'
            }`}
          >
            <Wallet className="w-5 h-5" />
            Quản Lý Rút Tiền
          </button>
          <button
            onClick={() => setActiveTab('tasks')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
              activeTab === 'tasks' 
                ? 'bg-orange-50 text-orange-600 border border-orange-200/80' 
                : 'text-slate-600 hover:bg-slate-50 border border-transparent'
            }`}
          >
            <CheckSquare className="w-5 h-5" />
            Quản Lý Tiếp Thị
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
              activeTab === 'users' 
                ? 'bg-orange-50 text-orange-600 border border-orange-200/80' 
                : 'text-slate-600 hover:bg-slate-50 border border-transparent'
            }`}
          >
            <Users className="w-5 h-5" />
            Quản Lý Tài Khoản
          </button>
        </div>
        
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-2xl mb-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
              A
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold truncate text-slate-900">{user?.displayName}</div>
              <div className="text-[10px] text-slate-500 truncate">{user?.email}</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Đăng Xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:pl-64 lg:pl-72 flex flex-col min-h-screen p-4 md:p-8">
        <div className="max-w-7xl mx-auto w-full space-y-6">
          <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black text-slate-900">
                {activeTab === 'withdrawals' && 'Danh Sách Yêu Cầu Rút Tiền'}
                {activeTab === 'tasks' && 'Danh Sách Hoàn Thành Tiếp Thị'}
                {activeTab === 'users' && 'Quản Lý Người Dùng Hệ Thống'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {activeTab === 'users' 
                  ? 'Khóa, mở khóa, hoặc xóa tài khoản người dùng.' 
                  : 'Phê duyệt hoặc từ chối các yêu cầu từ người dùng.'}
              </p>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {activeTab === 'withdrawals' && <AdminWithdrawals />}
            {activeTab === 'tasks' && <AdminTasks />}
            {activeTab === 'users' && <AdminUsers />}
          </div>
        </div>
      </main>
    </div>
  );
};
