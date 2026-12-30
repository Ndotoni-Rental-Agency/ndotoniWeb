'use client';

import { Property } from '@/API';
import { useLanguage } from '@/contexts/LanguageContext';
import { toTitleCase } from '@/lib/utils/common';
import { HomePrice, ListedPrice } from '@/components/property/HomePrice';
import VerifiedPropertyBadge from '@/components/property/VerifiedPropertyBadge';
import design from '@/components/design/Brand.module.css';

export function PropertyHeader({ property }: { property: Property }) {
  const { language } = useLanguage();
  const sw = language === 'sw';
  const { street, ward, district, region } = property.address ?? {};
  const area = [ward, district, region].filter(Boolean).join(', ');

  return (
    <header className={design.propertyHeading}>
      <div className="min-w-0">
        <h1 className={design.title}>{property.title}</h1>
        {(street || area) && (
          <p className={design.propertyLocation}>
            <span>{street && <span>{toTitleCase(street)}, </span>}{toTitleCase(area)}</span>
          </p>
        )}
        <div className={design.propertyMeta}>
          <p className="text-base text-ink-700 dark:text-gray-300">{property.monthlyStayId
              ? sw ? 'Ina samani, kwa mwezi' : 'Furnished, by the month'
              : sw ? 'Makazi ya muda mrefu' : 'Long-term home'}</p>
          {property.verified && <VerifiedPropertyBadge verified size="md" />}
        </div>
      </div>
      {property.pricing && (
        <p className={design.rentSummary}>
          <HomePrice amount={property.pricing.monthlyRent} currency={property.pricing.currency} /> <span>{sw ? 'kwa mwezi' : 'per month'}</span>
          <ListedPrice amount={property.pricing.monthlyRent} currency={property.pricing.currency} guide={!!property.monthlyStayId} className="block text-sm font-normal text-ink-500 dark:text-gray-400" />
        </p>
      )}
    </header>
  );
}
