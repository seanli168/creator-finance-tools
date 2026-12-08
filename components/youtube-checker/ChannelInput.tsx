'use client';

import type { FormEvent } from 'react';

type Props = {
  value: string;
  loading: boolean;
  onValueChange: (value: string) => void;
  onSubmit: (value: string) => void;
};

export default function ChannelInput({ value, loading, onValueChange, onSubmit }: Props) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(value.trim());
  }

  return (
    <form className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="channel-input">YouTube channel URL, @handle, or channel ID</label>
      <input
        id="channel-input"
        className="min-h-12 min-w-0 rounded-xl border border-slate-300 px-4 text-base text-slate-950 outline-none placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
        autoComplete="url"
        inputMode="url"
        maxLength={300}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder="youtube.com/@handle, @handle, or UC…"
        required
        value={value}
      />
      <button
        className="inline-flex min-h-12 items-center justify-center rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-60"
        disabled={loading}
        type="submit"
      >
        {loading ? 'Checking channel…' : 'Check channel'}
      </button>
    </form>
  );
}
