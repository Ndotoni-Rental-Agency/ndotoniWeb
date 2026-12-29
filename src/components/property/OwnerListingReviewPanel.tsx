'use client';

import { useState } from 'react';

interface Listing {
  propertyId: string;
  title?: string;
  status?: string;
  address?: { ward?: string; district?: string; region?: string };
  pricing?: { monthlyRent?: number; currency?: string };
  reviewed?: boolean;
}

export default function OwnerListingReviewPanel({ properties, token, expiresAt, sw }: {
  properties: Listing[]; token: string; expiresAt: number; sw: boolean;
}) {
  const [reviewed, setReviewed] = useState(() => new Set(properties.filter(p => p.reviewed).map(p => p.propertyId)));
  const help = `https://wa.me/255790720329?text=${encodeURIComponent(sw ? 'Naomba kuzungumza na msaidizi kuhusu matangazo yangu.' : 'I would like to speak with customer service about my listings.')}`;
  const remaining = properties.length - reviewed.size;
  return (
    <main className="min-h-screen bg-stone-50 px-4 py-8 text-stone-900 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xl font-bold tracking-tight text-emerald-800">ndotoni</span>
          <a href={help} target="_blank" rel="noopener noreferrer" className="rounded-full border border-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-800">{sw ? 'Zungumza na msaidizi' : 'Talk to customer service'}</a>
        </div>
        <h1 className="text-3xl font-semibold leading-tight">{sw ? 'Nyumba zako bado zinapatikana?' : 'Are your properties still available?'}</h1>
        <p className="mt-3 max-w-xl leading-7 text-stone-600">{sw ? 'Kagua kodi ya mwezi na upatikanaji wa kila nyumba. Ukithibitisha zote, vikumbusho vitasimama.' : 'Check the monthly rent and availability for each property. Once you confirm them all, the reminders stop.'}</p>
        <p className="mt-4 text-sm font-medium" role="status">{remaining ? (sw ? `${remaining} bado kukaguliwa` : `${remaining} left to review`) : (sw ? 'Yote yamekaguliwa. Asante!' : 'All reviewed. Thank you!')}</p>
        <div className="mt-6 space-y-5">
          {properties.map(property => <ReviewCard key={property.propertyId} property={property} token={token} sw={sw} done={reviewed.has(property.propertyId)} onDone={() => setReviewed(previous => new Set([...Array.from(previous), property.propertyId]))} />)}
        </div>
        <footer className="mt-8 space-y-2 text-sm leading-6 text-stone-500">
          <p>{sw ? 'Kiungo hiki ni binafsi. Usishiriki na watu wengine.' : 'This is a private link. Please keep it to yourself.'}</p>
          <p>{sw ? 'Kiungo kitaisha: ' : 'Link expires: '}{new Date(expiresAt).toLocaleDateString(sw ? 'sw-TZ' : 'en-GB')}</p>
          <a href={help} target="_blank" rel="noopener noreferrer" className="inline-block font-medium text-emerald-800 underline">{sw ? 'Unahitaji msaada? Timu yetu ipo hapa.' : 'Need a hand? Our team is here.'}</a>
        </footer>
      </div>
    </main>
  );
}

function ReviewCard({ property, token, sw, done, onDone }: { property: Listing; token: string; sw: boolean; done: boolean; onDone: () => void }) {
  const [rent, setRent] = useState(String(property.pricing?.monthlyRent ?? ''));
  const [currency, setCurrency] = useState(property.pricing?.currency || 'TZS');
  const [status, setStatus] = useState(property.status === 'OCCUPIED' ? 'OCCUPIED' : 'AVAILABLE');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const location = [property.address?.ward, property.address?.district, property.address?.region].filter(Boolean).join(', ');
  async function save(event: React.FormEvent) {
    event.preventDefault();
    setError('');
    // Accept ordinary thousands grouping, never guess mixed-currency/free-form prices.
    const cleaned = rent.trim();
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(cleaned)) {
      setError(sw ? 'Andika kodi kwa namba, mfano 500,000.' : 'Enter the rent as a number, for example 500,000.'); return;
    }
    const amount = Number(cleaned.replace(/,/g, ''));
    if (!Number.isFinite(amount) || amount <= 0 || amount > (currency === 'TZS' ? 1_000_000_000 : 1_000_000)) {
      setError(sw ? 'Tafadhali hakiki kiasi cha kodi.' : 'Please check the rent amount.'); return;
    }
    setBusy(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_WHATSAPP_API_URL || ''}/edit-token/${encodeURIComponent(token)}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId: property.propertyId, status, monthlyRent: amount, currency }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || (sw ? 'Imeshindikana kuhifadhi.' : 'Could not save. Please try again.'));
      onDone();
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not save.'); }
    finally { setBusy(false); }
  }
  return (
    <form onSubmit={save} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-semibold">{property.title || property.propertyId}</h2>
      {location && <p className="mt-1 text-sm leading-6 text-stone-500">{location}</p>}
      {done ? <p className="mt-5 rounded-xl bg-emerald-50 p-4 font-medium text-emerald-800">{sw ? '✓ Imethibitishwa. Hakuna hatua nyingine inayohitajika.' : '✓ Confirmed. Nothing else to do for this property.'}</p> : <>
        <fieldset disabled={busy} className="mt-5 space-y-5">
          <div className="grid grid-cols-[1fr_6rem] gap-3">
            <label className="text-sm font-medium">{sw ? 'Kodi kwa mwezi' : 'Monthly rent'}
              <input value={rent} onChange={e => setRent(e.target.value)} inputMode="decimal" autoComplete="off" required className="mt-2 min-h-12 w-full rounded-lg border border-stone-300 px-3 py-3 text-base focus:outline-emerald-700" />
            </label>
            <label className="text-sm font-medium">{sw ? 'Sarafu' : 'Currency'}
              <select value={currency} onChange={e => setCurrency(e.target.value)} className="mt-2 min-h-12 w-full rounded-lg border border-stone-300 bg-white px-2 py-3 text-base"><option>TZS</option><option>USD</option></select>
            </label>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">{sw ? 'Upatikanaji' : 'Availability'}</p>
            {[['AVAILABLE', sw ? 'Bado inapatikana' : 'Still available'], ['OCCUPIED', sw ? 'Haipatikani tena' : 'No longer available']].map(([value, label]) => <label key={value} className="mt-2 flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-stone-200 p-3 text-base"><input type="radio" name={`status-${property.propertyId}`} checked={status === value} onChange={() => setStatus(value)} className="h-5 w-5 accent-emerald-700" />{label}</label>)}
          </div>
          <p className="text-sm leading-6 text-stone-600">{sw ? `Ukithibitisha: ${Number(rent.replace(/,/g, '')).toLocaleString('sw-TZ')} ${currency} kwa mwezi.` : `You are confirming ${currency} ${Number(rent.replace(/,/g, '')).toLocaleString('en-GB')} per month.`}</p>
          <button type="submit" className="min-h-12 w-full rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900 disabled:opacity-60">{busy ? (sw ? 'Inahifadhi…' : 'Saving…') : (sw ? 'Thibitisha na hifadhi' : 'Confirm and save')}</button>
        </fieldset>
        {error && <p role="alert" className="mt-4 text-sm leading-6 text-red-700">{error}</p>}
      </>}
    </form>
  );
}
