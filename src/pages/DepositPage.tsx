import React, { useState } from 'react';
import { 
  ArrowDownLeft, 
  CreditCard, 
  Building2, 
  Smartphone, 
  QrCode, 
  Copy, 
  Check, 
  ShieldCheck, 
  CheckCircle2, 
  Coins,
  Zap
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const DepositPage: React.FC = () => {
  const { user, depositMoney } = useAuth();

  const [depositMethod, setDepositMethod] = useState<'bank' | 'card' | 'momo' | 'usdt'>('bank');
  const [depositAmount, setDepositAmount] = useState<number>(100000);
  const [copiedField, setCopiedField] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const [cardTelco, setCardTelco] = useState('VIETTEL');
  const [cardSerial, setCardSerial] = useState('');
  const [cardPin, setCardPin] = useState('');

  const quickAmounts = [50000, 100000, 200000, 500000, 1000000];

  const transferCode = `NEXUS ${user?.referralCode || '8888'}`;

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const handleTestDeposit = async () => {
    setLoading(true);
    setSuccessMsg('');
    try {
      const res = await depositMoney(depositAmount, depositMethod.toUpperCase());
      if (res.success) {
        setSuccessMsg(`Nạp thành công +${depositAmount.toLocaleString('vi-VN')} VNĐ vào tài khoản!`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardSerial || !cardPin) return;

    setLoading(true);
    try {
      const res = await depositMoney(depositAmount, `Thẻ ${cardTelco}`);
      if (res.success) {
        setSuccessMsg(`Nạp thẻ ${cardTelco} mệnh giá ${depositAmount.toLocaleString('vi-VN')}đ thành công!`);
        setCardSerial('');
        setCardPin('');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
            <ArrowDownLeft className="w-4 h-4" />
            <span>Nạp Tiền Nhanh Chóng</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">Nạp Tiền Vào Số Dư</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Tự động cộng tiền trong 10 giây qua mã QR VietQR hoặc Thẻ cào / Ví điện tử.
          </p>
        </div>

        <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-2xl border border-orange-200">
          <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
            <Coins className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-orange-800 uppercase font-bold">Số Dư Hiện Tại</div>
            <div className="text-sm font-black text-orange-600 font-mono">
              {(user?.balance || 0).toLocaleString('vi-VN')} VNĐ
            </div>
          </div>
        </div>
      </div>

      {/* Payment Method Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => setDepositMethod('bank')}
          className={`p-5 rounded-2xl border text-left transition-all ${
            depositMethod === 'bank'
              ? 'bg-orange-50/80 border-orange-400 text-orange-950 shadow-xs'
              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
          }`}
        >
          <Building2 className="w-5 h-5 mb-2 text-orange-500" />
          <div className="text-xs font-bold">Chuyển Khoản QR</div>
          <div className="text-[10px] text-slate-400">VietQR 24/7 tự động</div>
        </button>

        <button
          type="button"
          onClick={() => setDepositMethod('momo')}
          className={`p-5 rounded-2xl border text-left transition-all ${
            depositMethod === 'momo'
              ? 'bg-pink-50 border-pink-400 text-pink-950 shadow-xs'
              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
          }`}
        >
          <Smartphone className="w-5 h-5 mb-2 text-pink-600" />
          <div className="text-xs font-bold">Ví MoMo / ZaloPay</div>
          <div className="text-[10px] text-slate-400">Quét mã nhận ngay</div>
        </button>

        <button
          type="button"
          onClick={() => setDepositMethod('card')}
          className={`p-5 rounded-2xl border text-left transition-all ${
            depositMethod === 'card'
              ? 'bg-amber-50 border-amber-400 text-amber-950 shadow-xs'
              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
          }`}
        >
          <CreditCard className="w-5 h-5 mb-2 text-amber-600" />
          <div className="text-xs font-bold">Thẻ Cào Điện Thoại</div>
          <div className="text-[10px] text-slate-400">Viettel, Vina, Mobi</div>
        </button>

        <button
          type="button"
          onClick={() => setDepositMethod('usdt')}
          className={`p-5 rounded-2xl border text-left transition-all ${
            depositMethod === 'usdt'
              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-xs'
              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
          }`}
        >
          <Zap className="w-5 h-5 mb-2 text-emerald-600" />
          <div className="text-xs font-bold">USDT (TRC20)</div>
          <div className="text-[10px] text-slate-400">Tỷ giá 25.500 VNĐ</div>
        </button>
      </div>

      {/* Success Alert */}
      {successMsg && (
        <div className="flex items-center gap-2 p-4 text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: QR / Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick amount chips */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
            <label className="text-xs font-bold text-slate-700">
              Chọn Số Tiền Muốn Nạp (VNĐ)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {quickAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setDepositAmount(amt)}
                  className={`py-2 px-1 text-xs font-mono font-bold rounded-xl border transition-all ${
                    depositAmount === amt
                      ? 'bg-orange-500 text-white border-orange-500 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {amt.toLocaleString('vi-VN')} đ
                </button>
              ))}
            </div>
          </div>

          {/* Transfer Info: Bank / VietQR */}
          {(depositMethod === 'bank' || depositMethod === 'momo') && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <QrCode className="w-4 h-4 text-orange-500" />
                <span>Thông Tin Chuyển Khoản Tự Động</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                
                {/* QR Code Card */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-center flex flex-col items-center justify-center">
                  <img
                    src={`https://api.vietqr.io/image/970422-8888999988-qUvjXoE.jpg?accountName=NEXUS%20MMO%20VIETNAM&amount=${depositAmount}&addInfo=${encodeURIComponent(transferCode)}`}
                    alt="VietQR Chuyển Khoản"
                    className="w-48 h-48 object-contain rounded-xl bg-white p-2 border border-slate-200 shadow-xs"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="mt-2 text-[11px] font-bold text-slate-900">
                    Quét mã bằng App Ngân Hàng hoặc Ví
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Số tiền: {depositAmount.toLocaleString('vi-VN')} đ
                  </div>
                </div>

                {/* Account Details */}
                <div className="space-y-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-500 font-medium">Ngân hàng:</div>
                      <div className="text-xs font-bold text-slate-900">MB Bank (Quân Đội)</div>
                    </div>
                    <button
                      onClick={() => copyToClipboard('MB Bank', 'bank')}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      {copiedField === 'bank' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-500 font-medium">Số tài khoản:</div>
                      <div className="text-sm font-black text-orange-600 font-mono">8888999988</div>
                    </div>
                    <button
                      onClick={() => copyToClipboard('8888999988', 'acc')}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      {copiedField === 'acc' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-500 font-medium">Tên chủ tài khoản:</div>
                      <div className="text-xs font-bold text-slate-900">NEXUS MMO VIETNAM</div>
                    </div>
                  </div>

                  <div className="p-3 bg-orange-50 rounded-xl border border-orange-200 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-orange-800 font-bold">Nội dung chuyển khoản (Bắt buộc):</div>
                      <div className="text-sm font-black text-orange-600 font-mono">{transferCode}</div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(transferCode, 'code')}
                      className="text-orange-700 hover:text-orange-900"
                    >
                      {copiedField === 'code' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Instant Test Deposit Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleTestDeposit}
                  disabled={loading}
                  className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Xác Nhận Đã Chuyển Khoản (Nạp Thử Nghiệm Ngay)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Scratch card */}
          {depositMethod === 'card' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-amber-600" />
                <span>Nạp Tiền Bằng Thẻ Cào</span>
              </h3>

              <form onSubmit={handleCardSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nhà Mạng</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['VIETTEL', 'VINAPHONE', 'MOBIFONE'].map((tel) => (
                      <button
                        key={tel}
                        type="button"
                        onClick={() => setCardTelco(tel)}
                        className={`py-2.5 text-xs font-bold rounded-xl border transition-all ${
                          cardTelco === tel
                            ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        {tel}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Số Seri Thẻ</label>
                  <input
                    type="text"
                    required
                    placeholder="Nhập số seri in trên thẻ"
                    value={cardSerial}
                    onChange={(e) => setCardSerial(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mã Thẻ Cào (PIN)</label>
                  <input
                    type="text"
                    required
                    placeholder="Nhập mã cào dưới lớp tráng bạc"
                    value={cardPin}
                    onChange={(e) => setCardPin(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs transition-all active:scale-[0.98]"
                >
                  Nạp Thẻ Ngay
                </button>
              </form>
            </div>
          )}

          {/* USDT */}
          {depositMethod === 'usdt' && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-600" />
                <span>Nạp Tiền Qua Crypto USDT (Mạng TRC20)</span>
              </h3>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">Địa chỉ ví TRC20:</span>
                  <button
                    onClick={() => copyToClipboard('TNexUsMmO99AiTRC20WalletAddress888X', 'usdt')}
                    className="text-emerald-700 hover:underline flex items-center gap-1 font-mono font-bold"
                  >
                    <span>TNexUsMmO99Ai...888X</span>
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
                <div className="text-[11px] text-slate-500">
                  Tỷ giá quy đổi: 1 USDT = 25.500 VNĐ. Hệ thống tự động xác thực sau 12 xác nhận khối.
                </div>
              </div>

              <button
                type="button"
                onClick={handleTestDeposit}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Xác Nhận Đã Chuyển USDT
              </button>
            </div>
          )}

        </div>

        {/* Right 1 Col: Guidelines */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-orange-500" />
              <span>Lưu Ý Khi Nạp Tiền</span>
            </h4>

            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-orange-500 font-bold">•</span>
                <span>Vui lòng ghi đúng <strong>Nội dung chuyển khoản</strong> để hệ thống nhận diện và cộng tiền tự động.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-orange-500 font-bold">•</span>
                <span>Thời gian nạp tiền thông thường từ 5 đến 30 giây.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-orange-500 font-bold">•</span>
                <span>Nếu sau 5 phút chưa nhận được tiền, vui lòng liên hệ CSKH 24/7 để được hỗ trợ.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
};
