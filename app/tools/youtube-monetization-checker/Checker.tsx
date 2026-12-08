'use client';

import { useState, type FormEvent } from 'react';
import type { CheckResult } from '@/lib/youtube-monetization-checker';

const stateLabels = {
  found: '读到',
  not_found: '未读到',
  unavailable: '查不出',
} as const;

export default function Checker() {
  const [channel, setChannel] = useState('');
  const [result, setResult] = useState<CheckResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch('/api/youtube-monetization-checker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel: channel.trim() }),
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
        <form className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="channel-input">Channel URL, @handle, or channel ID</label>
          <input
            id="channel-input"
            className="min-h-12 min-w-0 rounded-xl border border-slate-300 px-4 text-base text-slate-950 outline-none placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            autoComplete="url"
            inputMode="url"
            maxLength={300}
            onChange={(event) => setChannel(event.target.value)}
            placeholder="youtube.com/@handle, @handle, or UC…"
            required
            value={channel}
          />
          <button
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? 'Checking public signals…' : 'Check channel'}
          </button>
        </form>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Checks public subscriber and video counts, a visible Join entry, ad-placement metadata on up to three recent public videos, and paid-promotion labels. Counts and video-page markers alone cannot prove YPP approval or creator revenue.
        </p>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          Your entry is fetched on demand for this check and is not saved by this site. YouTube may block or omit public page data; any unreadable signal is shown as unavailable.
        </p>
      </section>

      <div aria-live="polite" aria-atomic="true" className="mt-6">
        {loading ? (
          <p className="rounded-xl bg-blue-50 p-4 text-sm text-blue-950">Reading public channel data and up to three recent public video pages. This can take a few seconds.</p>
        ) : null}
        {error ? <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">{error}</p> : null}
        {result ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="result-title">
            <h2 id="result-title" className="text-xl font-bold text-slate-950">
              {result.channelName ?? 'Public channel check'}
            </h2>
            <a className="mt-1 inline-block break-all text-sm text-blue-800 underline underline-offset-2" href={result.channelUrl} rel="noreferrer" target="_blank">{result.channelUrl}</a>
            <p className={`mt-5 rounded-2xl p-4 text-base font-semibold leading-7 ${result.conflict ? 'bg-amber-50 text-amber-950' : 'bg-slate-100 text-slate-950'}`}>
              {result.conflict ? `信号不一致：${result.conflictDetails}` : result.conclusion}
            </p>

            <h3 className="mt-7 text-base font-semibold text-slate-950">Signals read for this result</h3>
            <ul className="mt-3 divide-y divide-slate-200">
              {result.signals.map((signal) => (
                <li className="py-4 first:pt-0 last:pb-0" key={signal.name}>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-slate-950">{signal.name}</h4>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{stateLabels[signal.state]}</span>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{signal.value}</p>
                  <p className="mt-1 break-all text-xs leading-5 text-slate-500">Source: {signal.source}</p>
                </li>
              ))}
            </ul>

            <details className="mt-6 rounded-xl border border-slate-200 p-4">
              <summary className="min-h-11 cursor-pointer py-2 font-medium text-slate-800">Pages read and attempted</summary>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                {result.readAttempts.map((attempt) => <li className="break-all" key={attempt}>{attempt}</li>)}
              </ul>
            </details>
            <p className="mt-4 text-xs leading-5 text-slate-500">Public page snapshot only. This tool does not access YouTube Studio, private analytics, YPP application state, or payout records.</p>
          </section>
        ) : null}
      </div>
    </>
  );
}

