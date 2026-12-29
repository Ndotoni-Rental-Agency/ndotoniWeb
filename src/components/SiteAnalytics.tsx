'use client';

import { Analytics } from '@vercel/analytics/next';

export default function SiteAnalytics() {
  return <Analytics beforeSend={event => {
    // Bearer edit links must not become page-view URLs in analytics.
    try { return new URL(event.url).pathname.startsWith('/edit/') ? null : event; }
    catch { return null; }
  }} />;
}
