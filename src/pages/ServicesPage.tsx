import React from 'react';
import { 
  Sparkles, 
  Check, 
  Zap, 
  Bot,
  ArrowRight
} from 'lucide-react';
import { INITIAL_SERVICES } from '../data/mockData';
import { ServiceItem } from '../types';

interface ServicesPageProps {
  onNavigate: (tab: string) => void;
  defaultCategory?: 'all' | 'accounts' | 'tools';
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, defaultCategory = 'all' }) => {

  const accountServices = INITIAL_SERVICES.filter(s => s.category === 'accounts');
  const toolServices = INITIAL_SERVICES.filter(s => s.category === 'tools');

  const renderServiceCard = (service: ServiceItem) => (
    <div
      key={service.id}
      className="p-6 rounded-3xl border border-slate-200 bg-white shadow-xs hover:border-[#0068FF]/30 transition-all flex flex-col justify-between group"
    >
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-600 flex items-center justify-center border border-slate-100 overflow-hidden shrink-0">
            {service.logo ? (
              <img src={service.logo} alt={service.title} className="w-full h-full object-cover" />
            ) : service.category === 'accounts' ? (
              <Bot className="w-5 h-5" />
            ) : (
              <Zap className="w-5 h-5" />
            )}
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">{service.title}</h3>
            <div className="text-base font-black text-[#0068FF] font-mono">
              {service.price.toLocaleString('vi-VN')} VNĐ
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed mb-4">
          {service.description}
        </p>

        <div className="space-y-2 mb-6">
          {service.features.map((feat, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      <a
        href="https://zalo.me/0904299087"
        target="_blank"
        rel="noreferrer"
        className="w-full py-3 bg-white border border-[#0068FF]/20 hover:bg-[#0068FF]/5 text-[#0068FF] font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2"
      >
        <img 
          src="/assets/zalo.svg" 
          alt="Zalo" 
          className="w-5 h-5"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <span>Liên Hệ Qua Zalo</span>
        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all -ml-2 group-hover:ml-0" />
      </a>
    </div>
  );

  return (
    <div className="space-y-8 font-sans">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0068FF]">
            <Sparkles className="w-4 h-4" />
            <span>Chợ Dịch Vụ & Phần Mềm Hỗ Trợ</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">Dịch Vụ Khác</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mua tài khoản AI bản quyền giá rẻ và phần mềm hỗ trợ tiếp thị tự động trực tiếp qua Zalo CSKH.
          </p>
        </div>
      </div>

      {/* Accounts Section */}
      {(defaultCategory === 'all' || defaultCategory === 'accounts') && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Bot className="w-5 h-5 text-slate-700" />
            <h3 className="text-lg font-black text-slate-900">Tài Khoản AI</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {accountServices.map(renderServiceCard)}
          </div>
        </div>
      )}

      {/* Tools Section */}
      {(defaultCategory === 'all' || defaultCategory === 'tools') && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-slate-700" />
            <h3 className="text-lg font-black text-slate-900">Tool Tự Động Hóa</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {toolServices.map(renderServiceCard)}
          </div>
        </div>
      )}

    </div>
  );
};
