'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PropertyCard } from '@/API';
import { getHomepagePropertiesFromCache } from '@/lib/homepage-cache';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePropertyFavorites } from '@/hooks/useProperty';
import styles from './HomeDesign.module.css';
import { showcase } from '@/lib/homepage-showcase';
import SearchPropertyGrid from '@/components/property/SearchPropertyGrid';

const INITIAL_VISIBLE = 6;

export function HomeListings({ initialData = null }: { initialData?: PropertyCard[] | null }) {
  const { language } = useLanguage();
  const sw = language === 'sw';
  const [properties, setProperties] = useState<PropertyCard[]>(() => initialData || []);
  const visibleCount = INITIAL_VISIBLE;
  const [loading, setLoading] = useState(!initialData);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { toggleFavorite, isFavorited } = usePropertyFavorites();

  useEffect(() => {
    if (initialData && attempt === 0) return;
    let active = true;
    setLoading(true);
    setFailed(false);
    getHomepagePropertiesFromCache()
      .then((data) => {
        if (active) setProperties(showcase(data));
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attempt, initialData]);

  return (
    <section
      className={styles.listings}
      aria-labelledby="home-listings-title"
    >
      <div className={styles.sectionHead}>
        <div>
          <h2 id="home-listings-title" className={styles.sectionTitle}>
            {sw ? 'Pata nafasi yako.' : 'Find your place.'}
          </h2>
          <p className={styles.sectionDescription}>
            {sw
              ? 'Pata unayopenda, kisha uliza kuhusu kutembelea.'
              : 'Find a place you like, then ask about a viewing.'}
          </p>
        </div>
      </div>
      {loading ? (
        <div className={`search-property-grid ${styles.propertyGrid}`} role="status">
          <span className="sr-only">
            {sw ? 'Inapakia nyumba…' : 'Loading homes…'}
          </span>
          {Array.from({ length: INITIAL_VISIBLE }, (_, i) => (
            <div
              key={i}
              aria-hidden="true"
              className="overflow-hidden"
            >
              <div className="aspect-[4/3] animate-pulse rounded-2xl bg-stone-100 motion-reduce:animate-none dark:bg-gray-800" />
              <div className="space-y-3 pt-4">
                <div className="h-4 w-2/3 rounded bg-stone-100 dark:bg-gray-800" />
                <div className="h-4 w-1/2 rounded bg-stone-100 dark:bg-gray-800" />
              </div>
            </div>
          ))}
        </div>
      ) : failed || properties.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 text-center dark:border-gray-700 dark:bg-gray-800">
          <p className="text-sm text-ink-700 dark:text-gray-200">
            {failed
              ? sw
                ? 'Nyumba hazijapakia. Unaweza kujaribu tena au kutafuta kwa eneo.'
                : 'Homes could not load. Try again or search by area.'
              : sw
                ? 'Tafuta kwa eneo kuona nyumba zinazokufaa.'
                : 'Search by area to find homes that suit you.'}
          </p>
          {failed && (
            <button
              type="button"
              onClick={() => setAttempt((value) => value + 1)}
              className="mt-4 min-h-11 rounded-xl bg-brand-800 px-5 text-sm font-bold text-white hover:bg-ink-800"
            >
              {sw ? 'Jaribu tena' : 'Try again'}
            </button>
          )}
        </div>
      ) : (
        <>
          <SearchPropertyGrid
            properties={properties.slice(0, visibleCount)}
            onFavoriteToggle={toggleFavorite}
            isFavorited={isFavorited}
            className={styles.propertyGrid}
          />
          <div className="mt-10">
            <Link href="/search" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-gray-300 px-5 text-base font-semibold text-ink-900 transition-colors hover:border-brand-700 hover:text-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 dark:border-gray-600 dark:text-white">
              {sw ? 'Angalia nyumba zote' : 'View all homes'} <ArrowRight size={17} />
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
