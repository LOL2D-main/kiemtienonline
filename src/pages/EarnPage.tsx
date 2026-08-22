import React, { useState, useRef, useEffect } from 'react';
import { 
  Building2, 
  Bot, 
  ChevronDown, 
  Check, 
  Copy, 
  ArrowRight,
  Phone,
  Clock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

type TrackingStatus = 'Đang xử lý' | 'Thành công' | 'Chưa nhập mã';

interface PhoneTracker {
  id: string;
  phone: string;
  status: TrackingStatus;
  date: string;
}

export const EarnPage: React.FC<{ defaultCategory?: 'bank' | 'ai' }> = ({ defaultCategory = 'bank' }) => {
  const { user, globalTasks, completeTask } = useAuth();

  const [selectedCategory, setSelectedCategory] = useState<'bank' | 'ai'>(defaultCategory);
  
  useEffect(() => {
    setSelectedCategory(defaultCategory);
  }, [defaultCategory]);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [copiedCode, setCopiedCode] = useState(false);

  // Tracker state based on globalTasks
  const [newName, setNewName] = useState('');

  const mySubmissions = globalTasks.filter(gt => gt.userId === user?.uid).sort((a, b) => b.timestamp - a.timestamp);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('0792362190');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleAddName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    
    // Call completeTask for MB Bank task
    completeTask('bank-task-1', newName.trim());
    setNewName('');
  };

  const categories = [
    {
      id: 'bank' as const,
      label: 'Tiếp thị ngân hàng',
      icon: Building2,
      desc: 'Hoa hồng tải app MB Bank & các ngân hàng'
    },
    {
      id: 'ai' as const,
      label: 'Tiếp thị tài khoản AI',
      icon: Bot,
      desc: 'Hợp tác đại lý bán tài khoản AI'
    }
  ];

  const currentCategoryObj = categories.find(c => c.id === selectedCategory) || categories[0];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Top Bar: Title + Platform/Category Selector */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-orange-600 mb-1">
            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
            <span>Tiếp Thị Liên Kết</span>
          </div>
          <h2 className="text-xl font-black text-slate-900">
            Nhiệm Vụ & Nhận Hoa Hồng
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Chọn danh mục tiếp thị để xem hướng dẫn chi tiết.
          </p>
        </div>

      </div>

      {/* Main Content Area */}
      {selectedCategory === 'bank' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Instructions */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm relative overflow-hidden">
            {/* Highlight Banner */}
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl">
              Nhiệm Vụ Hot
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#0047A0]/10 flex items-center justify-center shrink-0">
                {/* Simulated MB Logo */}
                <span className="text-[#0047A0] font-black text-xl tracking-tighter">MB</span>
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">Chi tiết tải app MB Bank</h3>
                <p className="text-xs text-orange-600 font-bold">Tặng 30k cho bạn, 10k cho người giới thiệu</p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Tải App MB Bank</div>
                  <a href="https://mobile.mbbank.com.vn/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 mt-1 text-xs font-bold text-[#0047A0] hover:underline">
                    <span>Link tải ứng dụng chính thức</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</div>
                <div className="text-sm font-bold text-slate-900 pt-0.5">Ấn tạo tài khoản</div>
              </div>

              <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</div>
                <div className="text-sm font-bold text-slate-900 pt-0.5">Nhập thông tin cá nhân</div>
              </div>

              <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ring-2 ring-orange-200">4</div>
                <div className="w-full">
                  <div className="text-sm font-bold text-slate-900">Nhập mã giới thiệu (Bắt buộc)</div>
                  <p className="text-xs text-slate-500 mt-0.5 mb-2">Nếu không nhập sẽ không nhận được tiền thưởng.</p>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center justify-between">
                      <div>
                        <span className="text-lg font-black font-mono tracking-wider text-orange-600">0792362190</span>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">NGUYEN NHAT THIEN</div>
                      </div>
                      <button
                        onClick={handleCopyCode}
                        className="p-2 hover:bg-orange-100 rounded-lg transition-colors text-slate-600 hover:text-orange-600"
                        title="Sao chép mã"
                      >
                        {copiedCode ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">5</div>
                <div className="text-sm font-bold text-slate-900 pt-0.5">Thiết lập thông tin đăng ký còn lại</div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-sm font-bold text-emerald-800 leading-snug">
                Nhập xong bạn sẽ được tặng <span className="text-emerald-600 font-black">30.000đ</span> có sẵn trong tài khoản MB Bank và được nhận <span className="text-emerald-600 font-black">10.000đ</span> trong website này!
              </p>
            </div>
          </div>

          {/* Right Column: Tracking */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm flex flex-col overflow-hidden h-[600px]">
            <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-lg font-black text-slate-900 mb-1">Theo Dõi Trạng Thái</h3>
              <p className="text-xs text-slate-500 mb-5">Nhập Họ và tên khách hàng (dùng nhập Mã giới thiệu) để kiểm tra trạng thái nhận thưởng.</p>
              
              <form onSubmit={handleAddName} className="flex gap-2">
                <div className="relative flex-1">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 font-bold flex items-center justify-center text-xs">@</div>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value.toUpperCase())}
                    placeholder="VD: NGUYEN Y KHOA"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!newName.trim()}
                  className="px-6 py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 disabled:hover:bg-slate-900 text-white font-bold text-sm rounded-xl transition-all shadow-xs"
                >
                  Thêm
                </button>
              </form>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {mySubmissions.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                    <AlertCircle className="w-6 h-6 text-slate-300" />
                  </div>
                  <p className="text-xs font-medium">Chưa có số điện thoại nào được theo dõi.</p>
                </div>
              ) : (
                mySubmissions.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex items-center justify-between gap-4">
                    <div>
                      <div className="font-mono font-bold text-slate-900 text-sm">
                        {item.submittedName}
                      </div>
                      <div className="text-[10px] text-slate-400 font-medium mt-0.5">
                        Ngày thêm: {new Date(item.timestamp).toLocaleDateString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      {item.status === 'pending' && (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 text-[10px] font-bold uppercase tracking-wider border border-amber-200/50">
                          <Clock className="w-3 h-3" />
                          Đang xử lý
                        </div>
                      )}
                      {item.status === 'missing_code' && (
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 text-[10px] font-bold uppercase tracking-wider border border-rose-200/50">
                          <XCircle className="w-3 h-3" />
                          Chưa nhập mã
                        </div>
                      )}
                      {item.status === 'success' && (
                        <>
                          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider border border-emerald-200/50">
                            <CheckCircle2 className="w-3 h-3" />
                            Thành công
                          </div>
                          <div className="text-[10px] font-black text-orange-600">
                            Nhận 30k (App) • 10k (Web)
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* AI Category View */}
      {selectedCategory === 'ai' && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm text-center">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl border border-indigo-100 flex items-center justify-center mb-6 shadow-inner">
              <Bot className="w-10 h-10 text-indigo-600" />
            </div>
            
            <h3 className="text-2xl font-black text-slate-900 mb-3">Tiếp thị tài khoản AI</h3>
            <p className="text-sm text-slate-600 mb-8 max-w-md mx-auto leading-relaxed">
              Trở thành đối tác phân phối các tài khoản AI cao cấp như ChatGPT Plus, Claude Pro, Midjourney. Liên hệ trực tiếp để trao đổi về chính sách đại lý và hoa hồng.
            </p>

            <div className="inline-block p-1 bg-slate-50 rounded-2xl border border-slate-200">
              <a 
                href="https://zalo.me/0904299087" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-4 bg-white hover:bg-[#0068FF]/5 rounded-xl transition-colors group"
              >
                <img 
                  src="/assets/zalo.svg" 
                  alt="Zalo" 
                  className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
                  onError={(e) => {
                    // Fallback if logo not found
                    (e.target as HTMLImageElement).style.display = 'none';
                    e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                  }}
                />
                <div className="hidden fallback-icon w-10 h-10 bg-[#0068FF] rounded-xl items-center justify-center text-white font-black text-sm">
                  Zalo
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Liên hệ trực tiếp qua Zalo</div>
                  <div className="text-lg font-black text-[#0068FF]">0904 299 087</div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-[#0068FF] group-hover:translate-x-1 transition-all ml-4" />
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

