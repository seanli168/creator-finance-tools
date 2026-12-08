import type { CheckResult } from '@/lib/youtube-checker-result';

export default function ChannelResult({ result }: { result: CheckResult }) {
  return (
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
          <dt className="text-sm text-slate-600">公开视频数（YouTube Data API）</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-950">{result.videoCount.toLocaleString('en-US')}</dd>
        </div>
        <div className="rounded-xl border border-slate-200 p-4">
          <dt className="text-sm text-slate-600">最近一条公开视频日期</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-950">{result.latestVideoDate}</dd>
        </div>
      </dl>
      <p className="mt-4 text-xs leading-5 text-slate-500">{result.note}</p>
    </section>
  );
}
