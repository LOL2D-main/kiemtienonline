import React, { useState } from 'react';
import { Key, Copy, RefreshCw, CheckCircle2 } from 'lucide-react';

export const PasswordTool: React.FC = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let chars = '';
    if (includeUppercase) chars += uppercase;
    if (includeLowercase) chars += lowercase;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    if (chars === '') {
      setPassword('Vui lòng chọn ít nhất 1 loại ký tự!');
      return;
    }

    let generated = '';
    for (let i = 0; i < length; i++) {
      generated += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(generated);
    setCopied(false);
  };

  const copyToClipboard = () => {
    if (!password || password.includes('Vui lòng')) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate on mount
  React.useEffect(() => {
    generatePassword();
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-6 font-sans">
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">Tạo Mật Khẩu Mạnh</h2>
            <p className="text-sm text-slate-500 mt-1">Bảo vệ tài khoản của bạn bằng mật khẩu ngẫu nhiên an toàn cao.</p>
          </div>
        </div>

        {/* Display */}
        <div className="relative mb-8">
          <div className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 pr-32 flex items-center min-h-[4.5rem]">
            <span className={`text-xl sm:text-2xl font-mono break-all ${password.includes('Vui lòng') ? 'text-red-500 text-base font-sans' : 'text-slate-800'}`}>
              {password}
            </span>
          </div>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button
              onClick={copyToClipboard}
              disabled={password.includes('Vui lòng')}
              className="p-2.5 text-slate-500 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-all shadow-sm disabled:opacity-50"
              title="Sao chép"
            >
              {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
            </button>
            <button
              onClick={generatePassword}
              className="p-2.5 text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all shadow-sm"
              title="Tạo mới"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold text-slate-700">Độ dài mật khẩu</label>
              <span className="text-sm font-black text-rose-600 w-8 text-right">{length}</span>
            </div>
            <input
              type="range"
              min="8"
              max="64"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
              <input
                type="checkbox"
                checked={includeUppercase}
                onChange={(e) => setIncludeUppercase(e.target.checked)}
                className="w-4 h-4 text-rose-500 rounded focus:ring-rose-500 accent-rose-500"
              />
              <span className="text-sm font-semibold text-slate-700">Chữ Hoa (A-Z)</span>
            </label>
            <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
              <input
                type="checkbox"
                checked={includeLowercase}
                onChange={(e) => setIncludeLowercase(e.target.checked)}
                className="w-4 h-4 text-rose-500 rounded focus:ring-rose-500 accent-rose-500"
              />
              <span className="text-sm font-semibold text-slate-700">Chữ Thường (a-z)</span>
            </label>
            <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="w-4 h-4 text-rose-500 rounded focus:ring-rose-500 accent-rose-500"
              />
              <span className="text-sm font-semibold text-slate-700">Chữ Số (0-9)</span>
            </label>
            <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="w-4 h-4 text-rose-500 rounded focus:ring-rose-500 accent-rose-500"
              />
              <span className="text-sm font-semibold text-slate-700">Ký Tự Đặc Biệt (!@#$)</span>
            </label>
          </div>
          
          <div className="pt-2">
            <button
              onClick={generatePassword}
              className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors shadow-sm text-sm"
            >
              Tạo Mật Khẩu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
