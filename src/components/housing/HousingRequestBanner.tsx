'use client';

import { useState } from 'react';
import { HousingRequestForm } from './HousingRequestForm';
import { useLanguage } from '@/contexts/LanguageContext';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

/**
 * Inline banner that expands into the housing request form.
 * Use this instead of a FAB to avoid clashing with WhatsApp button.
 */
export function HousingRequestBanner({ className = '' }: { className?: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const sw = useLanguage().language === 'sw';

  if (isExpanded) {
    return (
      <div className={className}>
        <HousingRequestForm onClose={() => setIsExpanded(false)} />
      </div>
    );
  }

  return (
    <button
      onClick={() => setIsExpanded(true)}
      className={`w-full bg-gradient-to-r from-brand-50 to-brand-50 dark:from-brand-900/20 dark:to-brand-900/20 border border-brand-200 dark:border-brand-800 rounded-2xl p-5 text-left hover:shadow-md transition-all group ${className}`}
    >
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 w-12 h-12 bg-brand-100 dark:bg-brand-800/50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
          <MagnifyingGlassIcon className="w-6 h-6 text-brand-600 dark:text-brand-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
            {sw ? 'Hukupata unachotaka?' : "Didn't find what you want?"}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {sw
              ? 'Unatafuta nyumba isiyo na samani au ya bei nafuu zaidi? Tuambie, tukusaidie kutafuta.'
              : 'Need an unfurnished or cheaper home? Tell us and we will help you look.'}
          </p>
        </div>
        <div className="flex-shrink-0 text-brand-600 dark:text-brand-400 font-medium text-sm hidden sm:block">
          {sw ? 'Eleza →' : 'Tell us →'}
        </div>
      </div>
    </button>
  );
}
