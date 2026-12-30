'use client';

import HomeSearchChoices from '@/components/home/HomeSearchChoices';

import { useState } from 'react';
import NaturalLanguageSearch from '@/components/ui/NaturalLanguageSearch';
import { useLanguage } from '@/contexts/LanguageContext';
import DestinationPicker from '@/components/location/DestinationPicker';
import styles from '@/components/home/HomeDesign.module.css';
import type { FlattenedLocation } from '@/lib/location/cloudfront-locations';

interface PropertyFilters {
  region?: string;
  district?: string;
  propertyType?: string;
  maxPrice?: number;
  minPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  ward?: string;
  originalText?: string;
}

export default function HeroSection({
  onSearch,
}: {
  onSearch: (filters: PropertyFilters) => void;
}) {
  const { language } = useLanguage();
  const sw = language === 'sw';
  const [location, setLocation] = useState<FlattenedLocation>({
    type: 'region',
    name: 'DAR ES SALAAM',
    displayName: 'Dar es Salaam',
  });
  const [budget, setBudget] = useState('');
  const [propertyType, setPropertyType] = useState('');


  return (
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <h1 className={styles.heroTitle}>
          {sw ? 'Nyumba nzuri. Mwanzo mpya.' : 'A place to love. A life to build.'}
        </h1>
        <p className={styles.heroDescription}>
          {sw
            ? 'Pata sehemu ya kutulia. Nyumba za kupanga, kwa maisha yako yanayofuata.'
            : 'Find a place to settle in. Long-term homes for your next chapter.'}
        </p>
      </div>
      <div className={styles.searchWrap} id="home-search">
        <NaturalLanguageSearch
          filters={{ region: location.type === 'region' ? location.name : location.regionName, district: location.type === 'district' ? location.name : undefined, maxPrice: budget ? Number(budget) : undefined, propertyType: propertyType || undefined }}
          onApply={(next) => onSearch(next)}
          onSearch={() => onSearch({ region: location.type === 'region' ? location.name : location.regionName, district: location.type === 'district' ? location.name : undefined, maxPrice: budget ? Number(budget) : undefined, propertyType: propertyType || undefined })}
        >
          <input type="hidden" name="region" value={location.type === 'region' ? location.name : location.regionName || ''} />
          {location.type === 'district' && <input type="hidden" name="district" value={location.name} />}
          <DestinationPicker variant="search-bar" selected={location} onSelect={setLocation} />
          <HomeSearchChoices propertyType={propertyType} budget={budget} onTypeChange={setPropertyType} onBudgetChange={setBudget} />
        </NaturalLanguageSearch>
      </div>
    </section>
  );
}
