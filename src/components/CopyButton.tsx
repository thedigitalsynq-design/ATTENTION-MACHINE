import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  label: string;
  copiedLabel?: string;
  getText: () => string;
  className?: string;
}

export function CopyButton({
  label,
  copiedLabel = 'Copied',
  getText,
  className = '',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = getText();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-full border border-white/[0.12] bg-white/[0.035] hover:bg-white/[0.08] hover:border-white/[0.22] text-xs font-medium text-slate-200 hover:text-white transition-all cursor-pointer ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
          <span className="text-emerald-300">{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-[#2DD4BF] shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
