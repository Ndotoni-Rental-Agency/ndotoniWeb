'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ScrollProvider } from '@/contexts/ScrollContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { HousingRequestInlineProvider } from '@/contexts/HousingRequestInlineContext';
import { RatesProvider } from '@/contexts/RatesContext';
import type { Rates } from '@/lib/dailyRates';
import AmplifyProvider from '@/components/ui/AmplifyProvider';

interface ClientProvidersProps {
  children: ReactNode;
  rates: Rates | null;
}

export default function ClientProviders({ children, rates }: ClientProvidersProps) {
  return (
    <LanguageProvider>
      <RatesProvider rates={rates}>
      <ThemeProvider>
        <ScrollProvider>
          <HousingRequestInlineProvider>
            <AmplifyProvider>
              {children}
            </AmplifyProvider>
          </HousingRequestInlineProvider>
        </ScrollProvider>
      </ThemeProvider>
      </RatesProvider>
    </LanguageProvider>
  );
}