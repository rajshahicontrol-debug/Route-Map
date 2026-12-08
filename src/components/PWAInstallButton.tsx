import React, { useState } from 'react';
import { Download, ExternalLink, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'header' | 'card' }> = ({
  variant = 'header',
}) => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const directAppUrl = typeof window !== 'undefined' ? window.location.origin : '/';

  const handleAction = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      {variant === 'header' ? (
        <button
          type="button"
          onClick={handleAction}
          title="অ্যাপ হিসেবে ইন্সটল করুন"
          className="min-h-[40px] px-2.5 sm:px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>ইন্সটল</span>
        </button>
      ) : (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-2.5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-slate-900">
                স্বতন্ত্র অ্যাপ হিসেবে ইন্সটল করুন
              </div>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                হোম স্ক্রিনে যোগ করলে ব্রাউজার বার ছাড়াই সরাসরি ও অফলাইনেও দ্রুত ওপেন হবে।
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleAction}
              className="flex-1 min-h-[44px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
            >
              <Download className="w-4 h-4" />
              <span>{isInstallable ? 'এখনই ইন্সটল করুন' : 'ইন্সটল নির্দেশিকা দেখুন'}</span>
            </button>
            {isInIframe && (
              <a
                href={directAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-emerald-100"
              >
                <ExternalLink className="w-4 h-4" />
                <span>সরাসরি খুলুন</span>
              </a>
            )}
          </div>
        </div>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-5 space-y-4 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Route Map অ্যাপ হিসেবে ইন্সটল করুন
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  হোম স্ক্রিন থেকে সরাসরি নিজস্ব অ্যাপের মতো চালু করতে পারবেন
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="বন্ধ করুন"
                className="min-h-[40px] min-w-[40px] rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isInIframe && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 space-y-2">
                <p className="text-xs text-amber-900 font-medium leading-relaxed">
                  অ্যাপটি বর্তমানে প্রিভিউ ফ্রেমের ভেতরে চলছে। সরাসরি ইন্সটল করতে নিচের বোতামে ট্যাপ করে মূল ব্রাউজারে খুলুন:
                </p>
                <a
                  href={directAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>ব্রাউজারে সরাসরি খুলুন</span>
                </a>
              </div>
            )}

            {isIOS ? (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Share className="w-4 h-4 text-blue-600" />
                  <span>iPhone / iPad (Safari):</span>
                </div>
                <p>১. Safari টুলবারের নিচে থাকা <strong>Share</strong> আইকনে ট্যাপ করুন।</p>
                <p>২. নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করে <strong>Add</strong> চাপুন।</p>
              </div>
            ) : (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-emerald-600" />
                  <span>Android / Chrome:</span>
                </div>
                <p>১. Chrome ব্রাউজারের উপরে ডানপাশে <strong>⋮ (মেনু)</strong> আইকনে ট্যাপ করুন।</p>
                <p>২. <strong>Install app</strong> অথবা <strong>Add to Home screen</strong> নির্বাচন করুন।</p>
                <p>৩. ইন্সটল হলে ফোনের হোম স্ক্রিন থেকে সরাসরি অ্যাপের মতো ওপেন হবে।</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full min-h-[44px] rounded-xl bg-slate-900 text-white text-xs font-bold"
            >
              বুঝেছি
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-16 lg:bottom-4 left-3 z-40 flex items-center gap-2 rounded-xl bg-amber-600 px-3 py-2 text-xs font-semibold text-white shadow-lg">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>অফলাইন মোড — সংরক্ষিত রুট ম্যাপ ব্যবহৃত হচ্ছে</span>
    </div>
  );
};
