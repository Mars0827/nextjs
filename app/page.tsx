'use client';

import { useState, useCallback } from 'react';
import { Background } from '@/components/background';
import { Nav } from '@/components/nav';
import { Hero } from '@/components/hero';
import { ProblemSection, HowItWorks, FeaturesSection, SampleReport, Pricing, FinalCTA, Footer } from '@/components/sections';
import { ReportCard } from '@/components/report-card';
import type { AuditResult } from '@/types/audit';

type ScanState = 'idle' | 'scanning' | 'done' | 'error';

export default function Page() {
  const [scanState, setScanState] = useState<ScanState>('idle');
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const scrollToHero = useCallback(() => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const runScan = useCallback(async (url: string) => {
    setScanState('scanning');
    setResult(null);
    setError(null);
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (data.success) {
        setResult(data as AuditResult);
        setScanState('done');
      } else {
        setError(data.error ?? 'Audit failed. Please check the URL and try again.');
        setScanState('error');
      }
    } catch {
      setError('Network error. Please try again.');
      setScanState('error');
    }
  }, []);

  const handleReaudit = useCallback(() => {
    setResult(null);
    setError(null);
    setScanState('idle');
    scrollToHero();
  }, [scrollToHero]);

  return (
    <>
      <Background />
      <Nav onAnalyze={scrollToHero} />
      <Hero
        onAnalyze={runScan}
        loading={scanState === 'scanning'}
        scanState={scanState}
        result={result}
        error={scanState === 'error' ? error : null}
      />
      <ProblemSection />
      <HowItWorks />
      <FeaturesSection />

      {result ? (
        <ReportCard result={result} onReaudit={handleReaudit} />
      ) : (
        <SampleReport />
      )}

      <Pricing />
      <FinalCTA onClick={scrollToHero} />
      <Footer />
    </>
  );
}
