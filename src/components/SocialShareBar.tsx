'use client';

import { useState, useSyncExternalStore } from 'react';
import { Share2, Check, Copy } from 'lucide-react';

interface SocialShareBarProps {
  url: string;
  title: string;
  isVi?: boolean;
}

const subscribe = () => () => {};
const getCanNativeShare = () => typeof navigator !== 'undefined' && typeof navigator.share === 'function';
const getServerShareSnapshot = () => false;

export function SocialShareBar({ url, title, isVi = true }: SocialShareBarProps) {
  const [copied, setCopied] = useState(false);
  const [manualShow, setManualShow] = useState(false);
  const canNativeShare = useSyncExternalStore(subscribe, getCanNativeShare, getServerShareSnapshot);

  if (!url) return null;

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${title} — Hiến Training`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setManualShow(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setManualShow(true);
    }
  };

  const handleNativeShare = async () => {
    if (canNativeShare) {
      try {
        await navigator.share({ title, url });
      } catch {
        // User cancelled share sheet
      }
    } else {
      await handleCopy();
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs sm:text-sm font-bold text-slate-800">
          {isVi ? 'Thấy bài viết hữu ích? Chia sẻ cho bạn bè & đồng nghiệp:' : 'Found this helpful? Share it:'}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {canNativeShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isVi ? 'Chia sẻ nhanh' : 'Share'}</span>
            </button>
          )}
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
          >
            <span>Facebook</span>
          </a>
          <a
            href={`https://threads.net/intent/post?text=${encodedText}&url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
          >
            <span>Threads</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-orange-50 text-slate-800 border border-slate-300 text-xs font-bold transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-600" />}
            <span>{copied ? (isVi ? 'Đã sao chép' : 'Copied') : (isVi ? 'Sao chép link' : 'Copy link')}</span>
          </button>
        </div>
      </div>
      {manualShow && (
        <input
          readOnly
          value={url}
          aria-label={isVi ? 'Địa chỉ bài viết' : 'Article URL'}
          onFocus={(e) => e.currentTarget.select()}
          className="block w-full rounded-lg border border-slate-300 bg-white p-2 text-xs text-slate-700"
        />
      )}
    </div>
  );
}
