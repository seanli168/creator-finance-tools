'use client';

import { useState, type FormEvent } from 'react';
import type { CheckResult } from '@/lib/youtube-monetization-checker';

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
            {loading ? 'Checking channel…' : 'Check channel'}
          </button>
        </form>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Reads subscriber count, video count, and the newest upload through YouTube Data API. A visible Join entry is checked separately on the public channel page.
        </p>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          This check does not access YouTube Studio, private analytics, YPP application status, or payout records. Public counts cannot prove that ad revenue is enabled.
        </p>
      </section>

      <div aria-live="polite" aria-atomic="true" className="mt-6">
        {loading ? (
          <p className="rounded-xl bg-blue-50 p-4 text-sm text-blue-950">Reading public channel data. This can take a few seconds.</p>
        ) : null}
        {error ? <p className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">{error}</p> : null}
        {result ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="result-title">
            <h2 id="result-title" className="text-xl font-bold text-slate-950">{result.channelName}</h2>
            <a className="mt-1 inline-block break-all text-sm text-blue-800 underline underline-offset-2" href={result.channelUrl} rel="noreferrer" target="_blank">{result.channelUrl}</a>
            <p className="mt-5 rounded-2xl bg-slate-100 p-4 text-xl font-bold text-slate-950">判定：{result.tier}</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">{result.basis}</p>

            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 p-4">
                <dt className="text-sm text-slate-600">订阅数（YouTube Data API）</dt>
                <dd className="mt-1 text-lg font-semibold text-slate-950">{result.subscriberCount.toLocaleString('en-US')}</dd>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <dt className="text-sm text-slate-600">视频数（YouTube Data API）</dt>
                <dd className="mt-1 text-lg font-semibold text-slate-950">{result.videoCount.toLocaleString('en-US')}</dd>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <dt className="text-sm text-slate-600">最近一条公开视频日期</dt>
                <dd className="mt-1 text-lg font-semibold text-slate-950">{result.latestVideoDate}</dd>
              </div>
            </dl>

            <div className="mt-4 rounded-xl border border-slate-200 p-4">
              <h3 className="font-semibold text-slate-950">会员入口</h3>
              <p className="mt-1 text-sm leading-6 text-slate-700">{result.joinEntry ? '读到公开的 Join / 会员入口。' : '会员入口未读到。公开页未读到入口不代表频道没有开通会员。'}</p>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">{result.note}</p>
          </section>
        ) : null}
      </div>
    </>
  );
}
