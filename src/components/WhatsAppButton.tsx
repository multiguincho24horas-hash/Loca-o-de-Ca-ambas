import React from 'react';
import { useSite } from '../context/SiteContext';
import { DEFAULT_WHATSAPP_MESSAGE, type WhatsAppOrigin } from '../utils/whatsapp';
import { trackWhatsAppClick } from '../utils/analytics';

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5l-1.391 5.063 5.188-1.359c1.469.797 3.125 1.219 4.844 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.953-.125-.453-.141-1.047-.344-1.797-.672-3.156-1.359-5.219-4.547-5.375-4.75-.156-.203-1.281-1.703-1.281-3.25s.813-2.313 1.094-2.625c.281-.313.625-.391.828-.391.203 0 .406.016.594.016.188 0 .438-.078.688.516.25.609.859 2.109.938 2.266.078.156.125.344.031.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.094 1.156 1.031 2.141 1.344 2.453 1.5.313.156.5.125.688-.094.188-.219.797-.922 1.016-1.234.219-.313.422-.266.719-.156.297.109 1.875.891 2.188 1.047.313.156.531.234.609.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  label: string;
  origin: WhatsAppOrigin;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppButton({
  label,
  origin,
  message = DEFAULT_WHATSAPP_MESSAGE,
  size = 'md',
  fullWidth = false,
  className = '',
}: WhatsAppButtonProps) {
  const { hasWhatsAppConfigured, getWhatsAppHref, handleWhatsAppIntent } = useSite();
  const href = getWhatsAppHref(message);

  const sizeClasses = {
    sm: 'min-h-[40px] px-4 py-2 text-xs sm:text-sm gap-2',
    md: 'min-h-[46px] px-6 py-3 text-sm sm:text-base gap-2.5',
    lg: 'min-h-[54px] px-8 py-4 text-base sm:text-lg gap-3',
  }[size];

  const baseClasses = `inline-flex items-center justify-center font-bold tracking-tight rounded-lg bg-[#25D366] text-[#0D2114] hover:bg-[#1FB858] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515] shadow-sm cursor-pointer ${
    fullWidth ? 'w-full' : ''
  } ${sizeClasses} ${className}`;

  if (hasWhatsAppConfigured && href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick(origin, label)}
        className={baseClasses}
        aria-label={`${label} pelo WhatsApp`}
      >
        <WhatsAppIcon className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
        <span className="truncate">{label}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => handleWhatsAppIntent(origin, message, label)}
      className={baseClasses}
      aria-label={`${label} pelo WhatsApp`}
    >
      <WhatsAppIcon className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
      <span className="truncate">{label}</span>
    </button>
  );
}
