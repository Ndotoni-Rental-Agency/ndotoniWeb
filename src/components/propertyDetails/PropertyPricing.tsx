'use client';

import { HomePrice, ListedPrice } from '@/components/property/HomePrice';
import React from 'react';
import { Property } from '@/API';
import { useLanguage } from '@/contexts/LanguageContext';

type Props = {
  property: Property;
};

export default function PropertyPricing({ property }: Props) {
  const { t, language } = useLanguage();
  if (!property?.pricing) return null;
  const sw = language === 'sw';
  const bills = property.pricing.utilitiesIncluded;

  return (
    <section id="costs">
      <h2 className="mb-3 text-xl font-bold text-ink-900 dark:text-white">
        {t('propertyDetails.pricingDetails')}
      </h2>

      <dl className="divide-y divide-ink-200 border-y border-ink-200 dark:divide-gray-700 dark:border-gray-700">
        <div className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-ink-500 dark:text-gray-400">
            {t('propertyDetails.monthlyRent')}
          </dt>
          <dd className="font-semibold tabular-nums text-ink-900 dark:text-white">
            <HomePrice amount={property.pricing.monthlyRent} currency={property.pricing.currency} />
            <ListedPrice amount={property.pricing.monthlyRent} currency={property.pricing.currency} guide={!!property.monthlyStayId} className="block text-right text-sm font-normal text-ink-500 dark:text-gray-400" />
          </dd>
        </div>
        {property.monthlyStayId && (
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-ink-500 dark:text-gray-400">
              {sw ? 'Umeme, maji na intaneti' : 'Electricity, water and internet'}
            </dt>
            <dd className="text-right font-semibold text-ink-900 dark:text-white">
              {bills === true
                ? sw ? 'Zimejumuishwa' : 'Included'
                : bills === false
                  ? sw ? 'Unalipa mwenyewe' : 'Paid separately'
                  : sw ? 'Muulize mwenyeji' : 'Ask the host'}
            </dd>
          </div>
        )}
      </dl>
      <p className="mt-4 max-w-prose text-sm leading-relaxed text-ink-500 dark:text-gray-400">
        {property.monthlyStayId
          ? sw
            ? 'Hii ni bei ya makadirio kwa mwezi mmoja. Tutaithibitisha pamoja na tarehe zako na mwenyeji kabla hujalipa.'
            : 'This is a guide price for one month. We confirm it and your dates with the host before you pay.'
          : sw
            ? 'Thibitisha miezi ya kodi ya kulipia mapema na mwenye tangazo.'
            : 'Confirm the number of rent months payable in advance with the contact.'}
      </p>
      {property.monthlyStayId && (
        <a
          href={`https://www.ndotonistays.com/property/${encodeURIComponent(property.monthlyStayId)}`}
          className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline-offset-4 hover:underline dark:text-brand-300"
        >
          {sw ? 'Unakaa chini ya mwezi? Angalia bei kwa usiku' : 'Staying less than a month? See the nightly price'}
        </a>
      )}
    </section>
  );
}
