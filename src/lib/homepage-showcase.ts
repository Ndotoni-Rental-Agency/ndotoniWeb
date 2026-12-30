import type { PropertyCard } from '@/API';
import type { HomepageCacheData } from './homepage-cache';
const HOME_LISTINGS_COUNT = 6;
// Below this a TZS listing is almost certainly a data-entry error, not a monthly rent
const MIN_PLAUSIBLE_TZS_RENT = 10000;

const isShowcaseReady = (property: PropertyCard) =>
  Boolean(property.thumbnail) &&
  !/\.(mp4|mov|avi|webm)(\?|$)/i.test(property.thumbnail || '') &&
  (property.currency !== 'TZS' ||
    property.monthlyRent >= MIN_PLAUSIBLE_TZS_RENT);

const WHOLE_HOMES = ['APARTMENT', 'HOUSE', 'STUDIO'];
// Large lodges are saved as houses, so the name is the only thing that tells them apart
const HOTEL_NAME = /\b(hotel|motel|lodge|hostel|guest\s?house)\b/i;

const isWholeHome = (property: PropertyCard) =>
  WHOLE_HOMES.includes(String(property.propertyType)) && !HOTEL_NAME.test(property.title || '');

const cityOf = (property: PropertyCard) =>
  (property.region || '').trim().toLowerCase().replace(/[\s_]+/g, '-');

/** One home from each city in turn, so no city fills the page. Keeps the order within a city. */
function acrossCities(properties: PropertyCard[]): PropertyCard[] {
  const cities = new Map<string, PropertyCard[]>();
  for (const property of properties) {
    const city = cityOf(property);
    cities.set(city, [...(cities.get(city) || []), property]);
  }
  const queues = Array.from(cities.values()).sort((a, b) => b.length - a.length);
  const mixed: PropertyCard[] = [];
  for (let turn = 0; mixed.length < properties.length; turn++) {
    for (const queue of queues) if (queue[turn]) mixed.push(queue[turn]);
  }
  return mixed;
}

/** Apartments and houses from different cities first; rooms and hotels only fill empty places. */
export function showcase(data: HomepageCacheData): PropertyCard[] {
  const unique = new Map<string, PropertyCard>();
  for (const property of [...data.featured, ...data.highestPrice, ...data.recent, ...data.lowestPrice]) {
    if (!unique.has(property.propertyId) && isShowcaseReady(property)) unique.set(property.propertyId, property);
  }
  const ready = Array.from(unique.values());
  return [
    ...acrossCities(ready.filter(isWholeHome)),
    ...acrossCities(ready.filter(property => !isWholeHome(property))),
  ].slice(0, HOME_LISTINGS_COUNT);
}
