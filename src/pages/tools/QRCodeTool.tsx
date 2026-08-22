import React, { useState } from 'react';
import { QrCode, Download, Link as LinkIcon, Type, FileText } from 'lucide-react';

export const QRCodeTool: React.FC = () => {
  const [qrType, setQrType] = useState<'url' | 'text'>('url');
  const [inputValue, setInputValue] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);

  const generateQRCode = () => {
    if (!inputValue.trim()) return;
    // Using a reliable public API for QR code generation
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(inputValue)}`;
    setQrCodeUrl(url);
  };

  const handleDownload = async () => {
    if (!qrCodeUrl) return;
    try {
      const response = await fetch(qrCodeUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `qrcode_${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Lỗi tải ảnh, vui lòng thử lại!");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900">Tạo Mã QR Miễn Phí</h2>
            <p className="text-sm text-slate-500 mt-1">Tạo mã QR cho đường link hoặc văn bản nhanh chóng, sắc nét.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-5">
            {/* Type Selection */}
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => { setQrType('url'); setQrCodeUrl(null); }}
                className={`flex-1 py-2 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${
                  qrType === 'url' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <LinkIcon className="w-4 h-4" /> URL / Link
              </button>
              <button
                onClick={() => { setQrType('text'); setQrCodeUrl(null); }}
                className={`flex-1 py-2 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${
                  qrType === 'text' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Type className="w-4 h-4" /> Văn bản
              </button>
            </div>

            {/* Input */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">
                {qrType === 'url' ? 'Nhập đường link (URL)' : 'Nhập nội dung văn bản'}
              </label>
              {qrType === 'url' ? (
                <input
                  type="url"
                  placeholder="https://example.com"
                  value={inputValue}
                  onChange={(e) => { setInputValue(e.target.value); setQrCodeUrl(null); }}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                />
              ) : (
                <textarea
                  placeholder="Nhập nội dung bạn muốn mã hóa vào QR..."
                  value={inputValue}
                  onChange={(e) => { setInputValue(e.target.value); setQrCodeUrl(null); }}
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all resize-none"
                />
              )}
            </div>

            <button
              onClick={generateQRCode}
              disabled={!inputValue.trim()}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <QrCode className="w-5 h-5" />
              Tạo Mã QR Ngay
            </button>
          </div>

          <div className="flex flex-col items-center justify-center p-8 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl">
            {qrCodeUrl ? (
              <div className="space-y-6 text-center animate-in zoom-in duration-300">
                <div className="p-4 bg-white rounded-2xl shadow-sm inline-block">
                  <img src={qrCodeUrl} alt="Mã QR" className="w-48 h-48" />
                </div>
                <button
                  onClick={handleDownload}
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold rounded-xl flex items-center gap-2 mx-auto transition-colors shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  Tải Xuống
                </button>
              </div>
            ) : (
              <div className="text-center text-slate-400 space-y-3">
                <div className="w-24 h-24 mx-auto border-4 border-dashed border-slate-200 rounded-xl flex items-center justify-center">
                  <FileText className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-sm font-medium">Nhập nội dung và nhấn Tạo mã để xem kết quả.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
