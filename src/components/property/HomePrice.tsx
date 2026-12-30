'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useRates } from '@/contexts/RatesContext';
import { isShillings, toShillings } from '@/lib/dailyRates';
import { formatCurrency } from '@/lib/utils/common';

/** The rent in shillings, whatever currency the host set it in. */
export function HomePrice({ amount, currency }: { amount: number; currency?: string }) {
  const converted = toShillings(amount, currency, useRates());
  return <>{converted === null ? formatCurrency(amount, currency) : formatCurrency(converted, 'TZS')}</>;
}

/** "Listed at $1,000". Nothing for homes already listed in shillings. */
export function ListedPrice({ amount, currency, className = 'text-sm text-ink-500 dark:text-gray-400' }: { amount: number; currency?: string; className?: string }) {
  const { language } = useLanguage();
  const converted = toShillings(amount, currency, useRates());
  if (isShillings(currency) || converted === null) return null;
  return <span className={className}>{language === 'sw' ? 'Bei ya mwenyeji' : 'Listed at'} {formatCurrency(amount, currency)}</span>;
}
