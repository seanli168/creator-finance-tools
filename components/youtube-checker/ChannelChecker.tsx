'use client';

import { useState } from 'react';
import type { CheckResult } from '@/lib/youtube-checker-result';
import ChannelInput from './ChannelInput';
import ChannelResult from './ChannelResult';

export default function ChannelChecker() {
  const [channel, setChannel] = useState('');
  const [result, setResult] = useState<CheckResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function check(value: string) {
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const response = await fetch('/api/youtube-monetization-checker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel: value }),
        cache: 'no-store',
      });
      const data = await response.json() as CheckResult & { error?: string };
      if (!response.ok) throw new Error(data.error ?? 'The channel could not be checked.');
      setResult(data);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'The channel could not be checked.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="checker-form-title">
        <h2 id="checker-form-title" className="text-lg font-semibold text-slate-950">Enter a YouTube channel</h2>
        <ChannelInput value={channel} loading={loading} onValueChange={setChannel} onSubmit={check} />
        <p className="mt-4 text-sm leading-6 text-slate-600">The result uses public subscriber and video counts plus the latest public upload date from YouTube Data API. It does not read YouTube Studio or private revenue records.</p>
        <p className="mt-2 text-xs leading-5 text-slate-500">Subscriber counts over 1,000 are rounded by YouTube to three significant figures. Meeting the public threshold does not establish YPP approval.</p>
      </section>

      <div aria-live="polite" aria-atomic="true" className="mt-6">
        {loading ? <p className="rounded-xl bg-blue-50 p-4 text-sm text-blue-950">Reading public channel data. This can take a few seconds.</p> : null}
        {error ? <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">{error}</p> : null}
        {result ? <ChannelResult result={result} /> : null}
      </div>
    </>
  );
}
