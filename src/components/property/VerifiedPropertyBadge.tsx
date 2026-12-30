'use client';

import React from 'react';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils/common';

interface VerifiedPropertyBadgeProps {
  verified: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export default function VerifiedPropertyBadge({
  verified,
  size = 'sm',
  className,
}: VerifiedPropertyBadgeProps) {
  const { t } = useLanguage();

  if (!verified) return null;

  const sizeClasses = {
    sm: 'text-sm gap-1.5',
    md: 'text-base gap-1.5',
  };

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center font-medium text-brand-800 dark:text-brand-300',
        sizeClasses[size],
        className
      )}
    >
      <ShieldCheckIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">{t('propertyDetails.verifiedProperty')}</span>
    </span>
  );
}
