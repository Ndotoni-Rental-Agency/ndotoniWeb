'use client';

import React, { useState, memo, useCallback } from 'react';
import Link from 'next/link';
import { ListingImage } from './ListingImage';
import { PropertyCard as PropertyCardType } from '@/API';
import { HomePrice, ListedPrice } from '@/components/property/HomePrice';
import { cn } from '@/lib/utils/common';
import { useAuth } from '@/contexts/AuthContext';
import { useAuthPrompt } from '@/contexts/AuthPromptContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Play, ShieldCheck } from 'lucide-react';
import { locationLine } from '@/lib/location/format';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SearchPropertyCardProps {
  property: PropertyCardType;
  className?: string;
  showFavorite?: boolean;
  onFavoriteToggle?: (propertyId: string) => void;
  isFavorited?: boolean;
  /** Load the photo immediately (first cards in view). */
  priority?: boolean;
  /** Stagger entrance delay in ms. When >0, the card pops in on mount. */
  enterDelay?: number;
}

const SearchPropertyCard: React.FC<SearchPropertyCardProps> = memo(
  ({
    property,
    className,
    showFavorite = true,
    onFavoriteToggle,
    isFavorited = false,
    priority = false,
    enterDelay = 0,
  }) => {
    const { t, language } = useLanguage();
    const { isAuthenticated } = useAuth();
    const { requireAuth } = useAuthPrompt();
    const reducedMotion = useReducedMotion();
    // Pop the heart once when it flips to favorited (not on initial render).
    const [heartPop, setHeartPop] = useState(false);
    const heartMounted = React.useRef(false);

    const propertyLink = `/property/${property.propertyId}`;
    const price = property.monthlyRent;
    const priceLabel = t('properties.perMonthShort');
    const bedrooms = property.bedrooms;
    const isVerified = property.verified;

    React.useEffect(() => {
      if (!heartMounted.current) {
        heartMounted.current = true;
        return;
      }
      if (isFavorited && !reducedMotion) {
        setHeartPop(true);
        const timer = window.setTimeout(() => setHeartPop(false), 450);
        return () => window.clearTimeout(timer);
      }
    }, [isFavorited, reducedMotion]);

    const handleFavoriteClick = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isAuthenticated) {
          requireAuth({
            action: { type: 'favorite', propertyId: property.propertyId },
          });
          return;
        }
        onFavoriteToggle?.(property.propertyId);
      },
      [isAuthenticated, onFavoriteToggle, property.propertyId, requireAuth],
    );

    const isVideoThumbnail =
      property.thumbnail &&
      (property.thumbnail.includes('/video/') ||
        property.thumbnail.match(/\.(mp4|mov|avi|webm)(\?|$)/i));

    const typeLabel = t(
      `properties.propertyTypes.${property.propertyType.toLowerCase()}`,
    );

    const popIn = enterDelay > 0 && !reducedMotion;

    return (
      <div
        className={cn('group h-full cursor-pointer', popIn && 'animate-pop-in', className)}
        style={popIn ? { animationDelay: `${enterDelay}ms` } : undefined}
      >
        <Link
          href={propertyLink}
          className="block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700"
        >
          {/* Image — 4:3 aspect, full width */}
          <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl bg-ink-100 dark:bg-gray-700">
            {property.thumbnail && !isVideoThumbnail ? (
              <ListingImage
                src={property.thumbnail}
                alt={property.title}
                priority={priority}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <svg
                      className="w-10 h-10 text-stone-300 dark:text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                }
              />
            ) : property.thumbnail && isVideoThumbnail ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-brand-50 text-brand-800 dark:bg-gray-700 dark:text-brand-200">
                <Play className="h-9 w-9" />
                <span className="text-sm font-semibold">
                  {language === 'sw' ? 'Angalia video' : 'View video'}
                </span>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-stone-300 dark:text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
            )}

            <div className="absolute right-2 top-2">
              {showFavorite && (
                <button
                  onClick={handleFavoriteClick}
                  aria-label={
                    isFavorited
                      ? t('properties.removeFromFavorites')
                      : t('properties.addToFavorites')
                  }
                  aria-pressed={isFavorited}
                  title={
                    isFavorited
                      ? t('properties.removeFromFavorites')
                      : t('properties.addToFavorites')
                  }
                  type="button"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700 dark:bg-gray-900/90"
                >
                  <Heart
                    className={cn(
                      'h-5 w-5 transition-colors',
                      heartPop && 'animate-heart-pop',
                      isFavorited
                        ? 'text-brand-600 fill-brand-600'
                        : 'text-ink-700 dark:text-gray-200',
                    )}
                    strokeWidth={isFavorited ? 0 : 2}
                  />
                </button>
              )}
            </div>
          </div>

          <div className="pt-3.5">
            <p className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold tracking-tight tabular-nums text-ink-900 dark:text-white">
                <HomePrice amount={price} currency={property.currency} />
              </span>
              <span className="text-sm text-ink-500 dark:text-gray-400">
                {priceLabel}
              </span>
            </p>
            <ListedPrice amount={price} currency={property.currency} guide={!!property.monthlyStayId} />
            <h3 className="mt-1 line-clamp-2 text-base font-medium leading-6 text-ink-900 underline-offset-4 group-hover:underline dark:text-white">
              {property.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-sm leading-6 text-ink-500 dark:text-gray-400">
              {locationLine(property)}
            </p>
            <p className="text-sm leading-6 text-ink-500 dark:text-gray-400">
              {[
                typeLabel,
                bedrooms && bedrooms > 0
                  ? `${bedrooms} ${t(bedrooms === 1 ? 'properties.bed' : 'properties.beds')}`
                  : '',
                property.monthlyStayId ? (language === 'sw' ? 'Ina samani' : 'Furnished') : '',
              ].filter(Boolean).join(' · ')}
            </p>
            {isVerified && (
              <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-brand-800 dark:text-brand-300">
                <ShieldCheck size={16} aria-hidden="true" />
                {t('propertyDetails.verifiedProperty')}
              </p>
            )}
          </div>
        </Link>
      </div>
    );
  },
);

SearchPropertyCard.displayName = 'SearchPropertyCard';
export default SearchPropertyCard;
