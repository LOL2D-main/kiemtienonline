import React, { useState } from 'react';
import { 
  Building2, 
  CreditCard, 
  User, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  AlertCircle, 
  Search, 
  Check 
} from 'lucide-react';
import { VN_BANKS } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';
import { VNBank } from '../types';

interface BankLinkPageProps {
  onNavigate?: (tab: string) => void;
}

export const BankLinkPage: React.FC<BankLinkPageProps> = ({ onNavigate }) => {
  const { linkBankAccount, user } = useAuth();

  const [selectedBank, setSelectedBank] = useState<VNBank | null>(VN_BANKS[1]); // Default MB Bank
  const [isBankPickerOpen, setIsBankPickerOpen] = useState(false);
  const [bankSearch, setBankSearch] = useState('');
  
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState(user?.displayName ? user.displayName.toUpperCase() : '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phone || '');
  const [branch, setBranch] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const filteredBanks = VN_BANKS.filter(b => 
    b.shortName.toLowerCase().includes(bankSearch.toLowerCase()) ||
    b.name.toLowerCase().includes(bankSearch.toLowerCase()) ||
    b.code.toLowerCase().includes(bankSearch.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedBank) {
      setError('Vui lòng chọn ngân hàng');
      return;
    }

    if (!accountNumber || accountNumber.length < 6) {
      setError('Số tài khoản không hợp lệ (tối thiểu 6 chữ số)');
      return;
    }

    if (!accountName || accountName.trim().length < 3) {
      setError('Vui lòng nhập họ và tên chủ tài khoản (in hoa không dấu)');
      return;
    }

    if (!phoneNumber || phoneNumber.length < 10) {
      setError('Số điện thoại liên hệ không hợp lệ');
      return;
    }

    setLoading(true);
    try {
      linkBankAccount({
        bankCode: selectedBank.code,
        bankName: selectedBank.name,
        bankShortName: selectedBank.shortName,
        accountNumber: accountNumber.trim(),
        accountName: accountName.toUpperCase().trim(),
        phoneNumber: phoneNumber.trim(),
        branch: branch.trim() || 'Hội sở chính'
      });

      if (onNavigate) {
        onNavigate('overview');
      }
    } catch (err: any) {
      setError('Có lỗi xảy ra khi liên kết ngân hàng.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 font-sans">
      
      {/* Header */}
      <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-xs">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Liên Kết Tài Khoản Ngân Hàng
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Điền thông tin tài khoản nhận tiền rút 24/7 qua cổng Napas247.
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-2 p-4 mb-6 text-sm bg-red-50 border border-red-200 text-red-700 rounded-2xl font-medium">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Bank Selector */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Tên Ngân Hàng <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsBankPickerOpen(!isBankPickerOpen)}
                className="w-full flex items-center justify-between px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 text-left hover:bg-slate-100 transition-colors"
              >
                {selectedBank ? (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-orange-600 flex items-center justify-center font-bold text-xs shadow-sm">
                      {selectedBank.code.slice(0, 3)}
                    </div>
                    <div>
                      <span className="font-black text-slate-900">{selectedBank.shortName}</span>
                      <span className="text-xs text-slate-500 ml-2">({selectedBank.name})</span>
                    </div>
                  </div>
                ) : (
                  <span className="text-slate-400 font-medium">Chọn ngân hàng thụ hưởng</span>
                )}
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Thay đổi</span>
              </button>

              {/* Bank Picker Dropdown */}
              {isBankPickerOpen && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-2 max-h-72 overflow-y-auto">
                  <div className="sticky top-0 bg-white p-1 pb-2 z-10">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Tìm tên ngân hàng (VCB, MB, ACB...)"
                        value={bankSearch}
                        onChange={(e) => setBankSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 text-sm font-medium bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 mt-1">
                    {filteredBanks.map((b) => (
                      <button
                        key={b.code}
                        type="button"
                        onClick={() => {
                          setSelectedBank(b);
                          setIsBankPickerOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-xl text-sm text-left transition-colors ${
                          selectedBank?.code === b.code ? 'bg-orange-50 text-orange-700 font-bold' : 'hover:bg-slate-50 text-slate-700 font-medium'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-orange-600 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                            {b.code.slice(0, 3)}
                          </div>
                          <div>
                            <div className="font-black text-slate-900">{b.shortName}</div>
                            <div className="text-xs text-slate-500">{b.name}</div>
                          </div>
                        </div>
                        {selectedBank?.code === b.code && (
                          <Check className="w-5 h-5 text-orange-600 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Account Name */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Tên Chủ Tài Khoản <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="NGUYEN VAN A"
                  required
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value.toUpperCase())}
                  className="w-full pl-11 pr-4 py-3.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-mono font-bold uppercase placeholder-slate-400 focus:outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-1.5 font-medium">Viết hoa không dấu</p>
            </div>

            {/* Account Number */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Số Tài Khoản <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Nhập số tài khoản"
                  required
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value.replace(/[^0-9]/g, ''))}
                  className="w-full pl-11 pr-4 py-3.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-mono font-bold placeholder-slate-400 focus:outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone Number */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                SĐT Đăng Ký Bank <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="tel"
                  placeholder="0988123456"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, ''))}
                  className="w-full pl-11 pr-4 py-3.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-mono font-bold placeholder-slate-400 focus:outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
              </div>
            </div>

            {/* Branch (Optional) */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Chi Nhánh <span className="text-slate-400 font-normal">(Tùy chọn)</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Hà Nội / TP.HCM"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium placeholder-slate-400 focus:outline-none focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Guarantee info */}
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs text-emerald-800 font-medium leading-relaxed">
              Cam kết bảo mật thông tin tài khoản tuyệt đối. Dữ liệu chỉ được sử dụng để hệ thống tự động chuyển khoản qua cổng thanh toán NAPAS 24/7 khi bạn thực hiện lệnh rút tiền.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-black text-sm rounded-2xl shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <span>Xác Nhận Liên Kết Ngân Hàng</span>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
