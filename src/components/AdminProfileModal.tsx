import React, { useRef, useState } from 'react';
import { Camera, MessageCircle, ShieldCheck, Trash2, User, X } from 'lucide-react';
import { ROUTES } from '../data/network';
import { STATIONS } from '../data/stations';
import { toBanglaDigits } from '../utils/formatters';
import { buildAppShareMessage, buildWhatsAppHref } from '../utils/whatsappShare';
import { PWAInstallButton } from './PWAInstallButton';

interface AdminProfileModalProps {
  isOpen?: boolean;
  isModal?: boolean;
  photoUrl: string | null;
  onUpdatePhoto: (dataUrl: string | null) => void;
  onClose?: () => void;
}

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const size = 320;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export const AdminProfileContent: React.FC<{
  photoUrl: string | null;
  onUpdatePhoto: (dataUrl: string | null) => void;
  onClose?: () => void;
  showCloseButton?: boolean;
}> = ({ photoUrl, onUpdatePhoto, onClose, showCloseButton }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      onUpdatePhoto(dataUrl);
    } catch {
      setUploadError('ছবি আপলোড করতে সমস্যা হয়েছে। অনুগ্রহ করে একটি সঠিক ছবি নির্বাচন করুন।');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="p-5 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">অ্যাডমিন প্রোফাইল</h2>
          <p className="text-xs text-slate-500">Route Map · বাংলাদেশ রেলওয়ে পশ্চিমাঞ্চল</p>
        </div>
        {showCloseButton && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="min-h-[44px] min-w-[44px] rounded-2xl flex items-center justify-center text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Admin Avatar & Name Card */}
      <div className="rounded-3xl bg-slate-900 text-white p-5 flex flex-col items-center text-center space-y-3">
        <div className="relative">
          <div className="w-28 h-28 rounded-full overflow-hidden bg-slate-800 border-4 border-emerald-400/80 shadow-xl flex items-center justify-center">
            {photoUrl ? (
              <img src={photoUrl} alt="Awal Arif" className="w-full h-full object-cover" />
            ) : (
              <User className="w-12 h-12 text-slate-400" />
            )}
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="প্রোফাইল ছবি পরিবর্তন করুন"
            className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-slate-900 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

        <div>
          <div className="flex items-center justify-center gap-1.5">
            <h3 className="text-xl font-bold tracking-tight">Awal Arif</h3>
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-xs text-slate-300 mt-0.5">
            অ্যাডমিন · Route Map (পশ্চিমাঞ্চল রেলওয়ে)
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex items-center gap-2 pt-1 w-full max-w-xs">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 min-h-[44px] px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          >
            <Camera className="w-4 h-4" />
            <span>{photoUrl ? 'ছবি পরিবর্তন করুন' : 'ছবি আপলোড করুন'}</span>
          </button>
          {photoUrl && (
            <button
              type="button"
              onClick={() => onUpdatePhoto(null)}
              aria-label="ছবি মুছে ফেলুন"
              className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-slate-800 hover:bg-red-500/20 text-slate-300 hover:text-red-300 flex items-center justify-center transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {uploadError && <p className="text-xs text-red-300">{uploadError}</p>}
      </div>

      {/* Standalone PWA Install Card & WhatsApp App Share */}
      <PWAInstallButton variant="card" />

      <a
        href={buildWhatsAppHref(buildAppShareMessage())}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full min-h-[46px] px-4 rounded-2xl bg-[#25D366] hover:bg-[#1fb857] text-slate-950 text-xs font-bold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>WhatsApp-এ অ্যাপ শেয়ার করুন</span>
      </a>

      {/* Network Summary Reference */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
          <div className="text-xs text-slate-500">মোট স্টেশন</div>
          <div className="text-2xl font-bold font-numeric text-slate-900 mt-0.5">
            {toBanglaDigits(STATIONS.length)}টি
          </div>
        </div>
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
          <div className="text-xs text-slate-500">মোট রেল রুট</div>
          <div className="text-2xl font-bold font-numeric text-slate-900 mt-0.5">
            {toBanglaDigits(ROUTES.length)}টি
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs text-slate-700">
        <div className="font-bold text-slate-900">স্টেশন শ্রেণিবিন্যাস ও ম্যাপ নির্দেশিকা</div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-yellow-400 border border-amber-800 shrink-0" />
          <span>হলুদ বৃত্ত — এ শ্রেণির স্টেশন (Class A)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-600 border border-blue-950 shrink-0" />
          <span>নীল বৃত্ত — বি শ্রেণির স্টেশন (Class B)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 border border-red-900 shrink-0" />
          <span>লাল বৃত্ত — ডি শ্রেণি ও হল্ট স্টেশন (Class D)</span>
        </div>
      </div>
    </div>
  );
};

export const AdminProfileModal: React.FC<AdminProfileModalProps> = ({
  isOpen,
  photoUrl,
  onUpdatePhoto,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto thin-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" />
        </div>
        <AdminProfileContent
          photoUrl={photoUrl}
          onUpdatePhoto={onUpdatePhoto}
          onClose={onClose}
          showCloseButton
        />
      </div>
    </div>
  );
};
