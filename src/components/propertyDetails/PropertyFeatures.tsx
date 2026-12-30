'use client';

import React from 'react';
import { Property } from '@/API';
import { useLanguage } from '@/contexts/LanguageContext';

type Props = {
  property: Property;
};

export default function PropertyFeatures({ property }: Props) {
  const { t, language } = useLanguage();
  const specs = [];
  const features = [];

  // Helper function to get translated status
  const getStatusTranslation = (status: string) => {
    const statusKey = status.toUpperCase();
    switch (statusKey) {
      case 'AVAILABLE':
        return t('propertyDetails.statusAvailable');
      case 'RENTED':
        return t('propertyDetails.statusRented');
      case 'MAINTENANCE':
        return t('propertyDetails.statusMaintenance');
      case 'DRAFT':
        return t('propertyDetails.statusDraft');
      default:
        return status.toLowerCase().replace('_', ' ');
    }
  };

  const kitchen = property.specifications;
  if (kitchen?.kitchenCount != null) {
    specs.push({ label: language === 'sw' ? 'Jiko' : 'Kitchen', value: kitchen.kitchenCount === 0 ? (language === 'sw' ? 'Hakuna' : 'None') : `${kitchen.kitchenCount}${kitchen.kitchenAccess === 'SHARED' ? (language === 'sw' ? ' · la pamoja' : ' · shared') : kitchen.kitchenAccess === 'PRIVATE' ? (language === 'sw' ? ' · binafsi' : ' · private') : ''}` });
  }

  // Build specs array (bedrooms, bathrooms, area, etc.)
  if (
    property.specifications?.bedrooms !== undefined &&
    property.specifications?.bedrooms !== null
  ) {
    specs.push({
      label: t('propertyDetails.bedrooms'),
      value: property.specifications.bedrooms.toString(),
    });
  }

  if (
    property.specifications?.bathrooms !== undefined &&
    property.specifications?.bathrooms !== null
  ) {
    specs.push({
      label: t('propertyDetails.bathrooms'),
      value: property.specifications.bathrooms.toString(),
    });
  }

  if (property.specifications?.squareMeters) {
    specs.push({
      label: t('propertyDetails.area'),
      value: `${property.specifications.squareMeters} m²`,
    });
  }

  if (
    property.specifications?.parkingSpaces !== undefined &&
    property.specifications?.parkingSpaces !== null
  ) {
    specs.push({
      label: t('propertyDetails.parking'),
      value:
        property.specifications.parkingSpaces > 0
          ? `${property.specifications.parkingSpaces}`
          : t('common.no'),
    });
  }

  if (
    property.specifications?.floors !== undefined &&
    property.specifications?.floors !== null
  ) {
    specs.push({
      label: t('propertyDetails.floors'),
      value: property.specifications.floors.toString(),
    });
  }

  if (property.specifications?.furnished === true) {
    specs.push({
      label: t('propertyDetails.furnished'),
      value: t('common.yes'),
    });
  }

  // Add property status
  if (property.status) {
    features.push({
      label: t('propertyDetails.status'),
      value: getStatusTranslation(property.status),
    });
  }

  // Add creation date
  if (property.createdAt) {
    features.push({
      label: t('propertyDetails.listed'),
      value: new Date(property.createdAt).toLocaleDateString(),
    });
  }

  // Add floor plan if available
  if (property.media?.floorPlan) {
    features.push({
      label: t('propertyDetails.floorPlan'),
      value: t('propertyDetails.availableNow'),
    });
  }

  if (specs.length === 0 && features.length === 0) return null;

  return (
    <section id="features">
      <h2 className="mb-4 text-xl font-bold text-ink-900 dark:text-white">
        {t('propertyDetails.propertyFeatures')}
      </h2>

      <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
        {[...specs, ...features].map((item) => (
          <div
            key={item.label}
            className="flex items-baseline justify-between gap-4 border-b border-ink-200 py-3.5 text-base dark:border-gray-700"
          >
            <dt className="text-ink-700 dark:text-gray-400">{item.label}</dt>
            <dd className="text-right font-semibold text-ink-900 dark:text-white">{item.value}</dd>
          </div>
        ))}
      </dl>

      {/* Floor Plan Link */}
      {property.media?.floorPlan && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
          <a
            href={property.media.floorPlan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            {t('propertyDetails.viewFloorPlan')}
          </a>
        </div>
      )}
    </section>
  );
}
