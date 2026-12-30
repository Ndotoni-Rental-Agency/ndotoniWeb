'use client';

import Link from 'next/link';
import { NeedHelpBanner } from '@/components/home/NeedHelpBanner';
import { useLanguage } from '@/contexts/LanguageContext';

export default function PropertyNotFound() {
  const sw = useLanguage().language === 'sw';
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
        {sw ? 'Nyumba hii haipo tena kwenye Ndotoni' : 'This home is no longer on Ndotoni'}
      </h1>
      <p className="mt-4 max-w-prose text-ink-600 dark:text-gray-300">
        {sw
          ? 'Angalia nyumba nyingine zilizopo, au tuambie unachohitaji.'
          : 'See the homes that are available, or tell us what you need.'}
      </p>
      <Link
        href="/search"
        className="mb-14 mt-8 inline-flex min-h-12 items-center rounded-xl bg-brand-700 px-6 text-base font-semibold text-white hover:bg-brand-800"
      >
        {sw ? 'Angalia nyumba zilizopo' : 'See available homes'}
      </Link>
      <NeedHelpBanner />
    </div>
  );
}
