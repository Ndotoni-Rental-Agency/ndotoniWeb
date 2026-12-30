import { describe, expect, it } from 'vitest';
import { showcase } from './homepage-showcase';

const home = (propertyId: string, propertyType: string, region: string, title = propertyId) =>
  ({ propertyId, propertyType, region, title, thumbnail: 'p.jpg', currency: 'TZS', monthlyRent: 900000 }) as any;
const data = (featured: any[], highestPrice: any[] = []) =>
  ({ featured, highestPrice, recent: [], lowestPrice: [], generatedAt: '', stage: '' });
const ids = (list: any[]) => list.map(p => p.propertyId);

describe('showcase', () => {
  it('puts whole homes from different cities ahead of hotel rooms', () => {
    const picks = showcase(data(
      [home('room', 'ROOM', 'dodoma'), home('lodge', 'HOUSE', 'dodoma', 'Dalig Executive Lodge')],
      [home('dar1', 'APARTMENT', 'dar-es-salaam'), home('dar2', 'APARTMENT', 'Dar es Salaam'), home('dar3', 'STUDIO', 'dar-es-salaam'),
        home('dod1', 'APARTMENT', 'DODOMA'), home('dod2', 'HOUSE', 'dodoma'), home('mwz', 'HOUSE', 'mwanza')],
    ));
    expect(ids(picks)).toEqual(['dar1', 'dod1', 'mwz', 'dar2', 'dod2', 'dar3']);
  });

  it('fills empty places with rooms when there are too few whole homes', () => {
    expect(ids(showcase(data([home('room', 'ROOM', 'dodoma'), home('flat', 'APARTMENT', 'arusha')])))).toEqual(['flat', 'room']);
  });
});
