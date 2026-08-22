import React, { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { BankLinkPage } from './pages/BankLinkPage';
import { OverviewPage } from './pages/OverviewPage';
import { EarnPage } from './pages/EarnPage';
import { WithdrawPage } from './pages/WithdrawPage';

import { ServicesPage } from './pages/ServicesPage';
import { HistoryPage } from './pages/HistoryPage';
import { ProfileModal } from './pages/ProfileModal';
import { QRCodeTool } from './pages/tools/QRCodeTool';
import { PasswordTool } from './pages/tools/PasswordTool';

import { AdminLayout } from './pages/admin/AdminLayout';

export const AppContent: React.FC = () => {
  const { user, loading, logout } = useAuth();

  const [currentRoute, setCurrentRoute] = useState<'landing' | 'login' | 'register'>('landing');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [profileInitialTab, setProfileInitialTab] = useState<'info' | 'security'>('info');

  const handleOpenProfile = (tab: 'info' | 'security' = 'info') => {
    setProfileInitialTab(tab);
    setIsProfileOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center text-slate-900 font-sans">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-3 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-xs text-slate-500 font-medium">Đang khởi tạo hệ thống NEXUS MMO...</p>
        </div>
      </div>
    );
  }

  // If not logged in -> Landing page or Login page
  if (!user) {
    if (currentRoute === 'login' || currentRoute === 'register') {
      return (
        <LoginPage 
          initialMode={currentRoute} 
          onBack={() => setCurrentRoute('landing')} 
        />
      );
    }
    return (
      <LandingPage onOpenAuth={(mode) => setCurrentRoute(mode || 'login')} />
    );
  }

  if (user.role === 'admin') {
    return <AdminLayout />;
  }

  // Dashboard layout
  if (user.isLocked) {
    return (
      <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 text-center font-sans">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-red-100 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-red-500"></div>
          <div className="w-20 h-20 mx-auto bg-red-50 rounded-full flex items-center justify-center mb-6">
            <span className="text-4xl">🔒</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Tài Khoản Đã Bị Khóa</h2>
          <p className="text-sm text-slate-500 mb-8 leading-relaxed">
            Tài khoản của bạn đã bị khóa bởi quản trị viên do vi phạm điều khoản dịch vụ hoặc có hoạt động bất thường. Vui lòng liên hệ hỗ trợ để biết thêm chi tiết.
          </p>
          <a
            href="https://zalo.me/0904299087"
            target="_blank"
            rel="noreferrer"
            className="w-full block py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-2xl transition-all shadow-md mb-3"
          >
            Liên Hệ Hỗ Trợ Qua Zalo
          </a>
          <button
            onClick={() => {
               logout();
            }}
            className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
          >
            Đăng xuất
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900 flex flex-col md:flex-row antialiased font-sans">
      
      {/* Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onNavigate={setActiveTab}
        isOpenMobile={isSidebarOpenMobile}
        onCloseMobile={() => setIsSidebarOpenMobile(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 md:w-[calc(100%-16rem)] lg:pl-72 lg:w-[calc(100%-18rem)] flex flex-col min-h-screen">
        
        {/* Top Header */}
        <Header
          onOpenSidebar={() => setIsSidebarOpenMobile(true)}
          onNavigate={setActiveTab}
          onOpenProfile={handleOpenProfile}
          activeTab={activeTab}
        />

        {/* Page Body */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-16">
          {activeTab === 'overview' && (
            <OverviewPage
              onNavigate={setActiveTab}
              onOpenBankModal={() => setActiveTab('bank_link')}
            />
          )}

          {(activeTab === 'earn' || activeTab === 'earn_bank' || activeTab === 'earn_ai') && (
            <EarnPage defaultCategory={activeTab === 'earn_ai' ? 'ai' : 'bank'} />
          )}
          {activeTab === 'withdraw' && (
            <WithdrawPage
              onOpenBankModal={() => setActiveTab('bank_link')}
            />
          )}


          {(activeTab === 'services' || activeTab === 'services_accounts' || activeTab === 'services_tools') && (
            <ServicesPage 
              onNavigate={setActiveTab} 
              defaultCategory={activeTab === 'services_accounts' ? 'accounts' : activeTab === 'services_tools' ? 'tools' : 'all'} 
            />
          )}

          {activeTab === 'free_qr' && <QRCodeTool />}
          {activeTab === 'free_password' && <PasswordTool />}

          {activeTab === 'history' && <HistoryPage />}

          {activeTab === 'bank_link' && <BankLinkPage onNavigate={setActiveTab} />}
        </main>
      </div>

      {/* Global Modals */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        initialTab={profileInitialTab}
      />
    </div>
  );
};
