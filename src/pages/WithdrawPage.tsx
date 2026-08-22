import React, { useState } from 'react';
import { 
  CreditCard, 
  Wallet, 
  Building2, 
  Plus, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Check, 
  Lock, 
  HelpCircle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface WithdrawPageProps {
  onOpenBankModal: () => void;
}

export const WithdrawPage: React.FC<WithdrawPageProps> = ({ onOpenBankModal }) => {
  const { user, bankAccounts, withdrawMoney, transactions } = useAuth();

  const [selectedBankId, setSelectedBankId] = useState<string>(
    bankAccounts.length > 0 ? bankAccounts[0].id : ''
  );
  const [amount, setAmount] = useState<string>('');
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const quickAmounts = [50000, 100000, 200000, 500000, 1000000];

  const handleQuickAmount = (val: number) => {
    setAmount(val.toString());
    setError('');
  };

  const handleWithdrawAll = () => {
    if (user) {
      setAmount(user.balance.toString());
      setError('');
    }
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (bankAccounts.length === 0) {
      setError('Vui lòng liên kết tài khoản ngân hàng trước khi thực hiện rút tiền.');
      return;
    }

    const numAmount = parseInt(amount, 10);
    if (isNaN(numAmount) || numAmount < 50000) {
      setError('Số tiền rút tối thiểu là 50.000 VNĐ.');
      return;
    }

    if (!user || user.balance < numAmount) {
      setError('Số dư khả dụng không đủ để thực hiện lệnh rút tiền này.');
      return;
    }

    setLoading(true);
    try {
      const activeBankId = selectedBankId || bankAccounts[0].id;
      const res = await withdrawMoney(numAmount, activeBankId, pin);
      if (res.success) {
        setSuccessMsg(res.message);
        setAmount('');
        setPin('');
      } else {
        setError(res.message);
      }
    } catch (err: any) {
      setError('Đã xảy ra lỗi khi tạo lệnh rút tiền.');
    } finally {
      setLoading(false);
    }
  };

  const withdrawTransactions = transactions.filter(t => t.type === 'withdraw');

  return (
    <div className="space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
            <ShieldCheck className="w-4 h-4" />
            <span>Cổng Rút Tiền Tự Động 24/7</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">Rút Tiền Về Ngân Hàng</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Hỗ trợ chuyển tiền nhanh 24/7 qua Napas247, hoàn toàn miễn phí giao dịch.
          </p>
        </div>

        <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-2xl border border-orange-200">
          <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
            <Wallet className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-orange-800 uppercase font-bold">Số Dư Rút Khả Dụng</div>
            <div className="text-sm font-black text-orange-600 font-mono">
              {(user?.balance || 0).toLocaleString('vi-VN')} VNĐ
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Linked Banks & Withdraw Form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Linked Banks Section */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-orange-500" />
                <span>Tài Khoản Ngân Hàng Thụ Hưởng</span>
              </h3>

              <button
                type="button"
                onClick={onOpenBankModal}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 transition-colors"
              >
                <Plus className="w-3.5 h-3.5 text-orange-500" />
                <span>Thêm Ngân Hàng</span>
              </button>
            </div>

            {bankAccounts.length === 0 ? (
              <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-700 mx-auto flex items-center justify-center">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Bạn chưa liên kết tài khoản ngân hàng</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Để thực hiện rút tiền, bạn cần liên kết tài khoản ngân hàng nhận tiền (Vietcombank, MB, Techcombank...).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenBankModal}
                  className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95"
                >
                  Liên Kết Ngân Hàng Ngay
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {bankAccounts.map((b) => {
                  const isSelected = (selectedBankId || bankAccounts[0].id) === b.id;
                  return (
                    <div
                      key={b.id}
                      onClick={() => setSelectedBankId(b.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all relative ${
                        isSelected
                          ? 'bg-orange-50/70 border-orange-400 shadow-xs'
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-xs">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}

                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-orange-600 flex items-center justify-center font-black text-xs shadow-xs">
                          {b.bankCode.slice(0, 3)}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900">{b.bankShortName}</div>
                          <div className="text-[10px] text-slate-500">{b.branch || 'Hội sở chính'}</div>
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-slate-200">
                        <div className="text-xs font-mono font-bold text-slate-900">
                          {b.accountNumber}
                        </div>
                        <div className="text-[11px] font-bold text-slate-600 uppercase mt-0.5">
                          {b.accountName}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Withdrawal Form */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-orange-500" />
              <span>Tạo Lệnh Rút Tiền</span>
            </h3>

            {error && (
              <div className="flex items-center gap-2 p-3 text-xs bg-red-50 border border-red-200 text-red-700 rounded-xl">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="flex items-center gap-2 p-3 text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleWithdraw} className="space-y-4">
              
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Số Tiền Muốn Rút (VNĐ)
                  </label>
                  <button
                    type="button"
                    onClick={handleWithdrawAll}
                    className="text-xs font-bold text-orange-600 hover:underline"
                  >
                    Rút Tất Cả
                  </button>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="Tối thiểu 50.000"
                    value={amount ? parseInt(amount, 10).toLocaleString('vi-VN') : ''}
                    onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full pl-4 pr-16 py-3 text-base font-mono font-bold bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-orange-500 transition-all"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                    VNĐ
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mt-2">
                  {quickAmounts.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleQuickAmount(q)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-[11px] font-mono font-bold text-slate-700 rounded-lg transition-colors"
                    >
                      +{q.toLocaleString('vi-VN')} đ
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mã PIN Giao Dịch (Mặc định: 6 số bất kỳ hoặc để trống)
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    maxLength={6}
                    placeholder="••••••"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono placeholder-slate-400 focus:outline-none focus:bg-white focus:border-orange-500 transition-all"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Phí rút tiền:</span>
                  <span className="text-emerald-700 font-bold">0 VNĐ (Miễn phí)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Thời gian xử lý:</span>
                  <span className="text-slate-900 font-bold">Tức thì (30 - 60 giây)</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || bankAccounts.length === 0}
                className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <ArrowUpRight className="w-4 h-4" />
                    <span>Xác Nhận Rút Tiền Ngay</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

        {/* Right 1 Col: Rules & History */}
        <div className="space-y-6">
          
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-orange-500" />
              <span>Quy Định Rút Tiền</span>
            </h3>

            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-orange-500 font-bold">1.</span>
                <span>Hạn mức rút tiền tối thiểu 50.000 VNĐ, không giới hạn số lần rút trong ngày.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-orange-500 font-bold">2.</span>
                <span>Tên chủ tài khoản ngân hàng phải trùng khớp để hệ thống Napas247 xử lý tự động.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-orange-500 font-bold">3.</span>
                <span>Tiền sẽ về tài khoản ngân hàng trong vòng 30 giây đến tối đa 5 phút.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-500" />
              <span>Lịch Sử Lệnh Rút Tiền</span>
            </h3>

            <div className="space-y-2">
              {withdrawTransactions.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  Chưa có lệnh rút tiền nào
                </div>
              ) : (
                withdrawTransactions.map((tx) => (
                  <div key={tx.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900 font-mono">
                        -{tx.amount.toLocaleString('vi-VN')} đ
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Thành Công
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">{tx.description}</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-1 flex items-center justify-between">
                      <span>Mã: {tx.txCode || 'WD88392102'}</span>
                      <span>{new Date(tx.timestamp).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
