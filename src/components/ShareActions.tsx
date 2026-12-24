import React, { useState } from 'react';
import { Check, Link2, MessageCircle } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

interface ShareActionsProps {
  compact?: boolean;
  className?: string;
}

export const ShareActions: React.FC<ShareActionsProps> = ({
  compact = false,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () => {
    if (typeof window === 'undefined') return '';
    return window.location.origin + window.location.pathname;
  };

  const handleCopyLink = async () => {
    const url = getShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleWhatsAppShare = () => {
    const url = getShareUrl();
    const message = `${weddingConfig.share.whatsappMessage}\n${url}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`flex flex-wrap items-center justify-center gap-2.5 ${className}`}>
      <button
        type="button"
        onClick={handleWhatsAppShare}
        className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[#5D6B52]/40 bg-[#E8ECE4]/80 font-medium uppercase tracking-[0.16em] text-[#4A5641] transition-colors hover:border-[#5D6B52] hover:bg-[#5D6B52] hover:text-[#FFFDF9] ${
          compact ? 'px-4 py-2 text-[10px]' : 'px-5 py-2.5 text-[11px]'
        }`}
      >
        <MessageCircle className="h-3.5 w-3.5" />
        Share on WhatsApp
      </button>
      <button
        type="button"
        onClick={handleCopyLink}
        className={`inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B89658]/45 bg-[#FFFDF9] font-medium uppercase tracking-[0.16em] text-[#6E6256] transition-colors hover:border-[#B89658] hover:text-[#2C2621] ${
          compact ? 'px-4 py-2 text-[10px]' : 'px-5 py-2.5 text-[11px]'
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#5D6B52]" />
            Link Copied
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5 text-[#B89658]" />
            Copy Invite Link
          </>
        )}
      </button>
    </div>
  );
};
