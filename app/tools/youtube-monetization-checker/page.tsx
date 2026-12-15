import Link from '@/components/CanonicalLink';
import Image from 'next/image';
import Checker from './Checker';

export const metadata = {
  alternates: { canonical: '/tools/youtube-monetization-checker/' },
  title: 'YouTube Monetization Checker - Creator Finance Tools',
  description: 'Check whether a YouTube channel’s public subscriber count has reached 1,000. This public lookup cannot verify full YPP eligibility or approval.',
  openGraph: {
    title: 'YouTube Monetization Checker - Creator Finance Tools',
    description: 'Check a YouTube channel’s public subscriber threshold and see what the public count cannot confirm.',
    url: 'https://creatorfinancehub.com/tools/youtube-monetization-checker/',
    siteName: 'Creator Finance Tools',
    type: 'website',
  },
};

const faq = [
  {
    question: 'Which YouTube Data API fields provide the counts?',
    answer: 'The lookup reads statistics.subscriberCount and statistics.videoCount from channels.list. It uses the channel uploads playlist and the latest returned video’s publishedAt field to show a recent upload date.',
  },
  {
    question: 'Why can the subscriber count appear rounded?',
    answer: 'YouTube may return public subscriber totals above 1,000 rounded down to three significant figures. The checker displays the API value it receives and does not estimate the hidden digits.',
  },
  {
    question: 'Does videoCount include every upload on a channel?',
    answer: 'It is the public video total returned by YouTube Data API. It is not a count of private channel uploads and does not report views or watch time.',
  },
  {
    question: 'What does “reached the subscriber threshold” mean?',
    answer: 'It means the returned public subscriber count is at least 1,000. It describes that one count only; it does not mean the channel has met every YPP requirement or passed review.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function YouTubeMonetizationCheckerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">YouTube public subscriber threshold</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">YouTube Monetization Checker</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">This page answers one question: has this YouTube channel’s public subscriber count reached the 1,000-subscriber line? The result is a public count check, not a decision about full YPP eligibility or approval.</p>
            <div className="mt-6"><Checker /></div>
            <figure className="mt-8">
              <Image src="/images/youtube-public-count-api-flow.svg" alt="Public YouTube Data API channel fields flow to a subscriber comparison with 1,000; qualified watch hours, Shorts eligibility, Earn status, and revenue are not returned" width={1200} height={440} unoptimized className="h-auto w-full rounded-2xl border border-slate-200" />
              <figcaption className="mt-2 text-sm leading-6 text-slate-600">The result describes public API fields only; it does not inspect private YPP eligibility or revenue.</figcaption>
            </figure>

            <section className="mt-12" aria-labelledby="three-steps">
              <h2 id="three-steps" className="text-2xl font-bold text-slate-950">Use the public count check in three steps</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-slate-700">
                <li>Enter a YouTube channel URL, @handle, or channel ID. These are the three accepted input formats.</li>
                <li>The lookup reads the public channel fields and upload date listed below. It does not read private channel analytics.</li>
                <li>Read the result as a subscriber-count comparison with 1,000. That classification says nothing about private watch hours, policy review, or YPP approval.</li>
              </ol>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-slate-900"><tr><th className="p-4 font-semibold">Result field</th><th className="p-4 font-semibold">Public source</th></tr></thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Channel name</th><td className="p-4"><code>channels.list</code> → <code>snippet.title</code></td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Channel ID and link</th><td className="p-4"><code>channels.list</code> → <code>id</code>; the link is formed from that ID</td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Subscriber and public video counts</th><td className="p-4"><code>channels.list</code> → <code>statistics.subscriberCount</code> and <code>statistics.videoCount</code></td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Latest upload date</th><td className="p-4"><code>contentDetails.relatedPlaylists.uploads</code>, then <code>playlistItems</code> and <code>videos.list</code> → <code>snippet.publishedAt</code></td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Threshold and explanation</th><td className="p-4">Derived from the returned <code>subscriberCount</code> compared with 1,000</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12" aria-labelledby="count-meaning">
              <h2 id="count-meaning" className="text-2xl font-bold text-slate-950">What the result can and cannot show</h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-slate-900"><tr><th className="p-4 font-semibold">Public signal or result</th><th className="p-4 font-semibold">What it can show</th><th className="p-4 font-semibold">What it cannot establish</th></tr></thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Subscriber count reaches the threshold</th><td className="p-4">The returned public count is at least 1,000.</td><td className="p-4">It does not mean the channel meets every YPP requirement or passed the full eligibility review.</td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Public video count</th><td className="p-4">The number of public videos in the API response.</td><td className="p-4">It is not qualified public watch time.</td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">An ad appears on a video</th><td className="p-4">An ad was served or selected for that viewing context.</td><td className="p-4">It does not prove the creator receives an ad-revenue share.</td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Public channel data</th><td className="p-4">Only the public fields listed in the result.</td><td className="p-4">It is not private YouTube Studio, Earn, or revenue data.</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12" aria-labelledby="ypp-levels">
              <h2 id="ypp-levels" className="text-2xl font-bold text-slate-950">YouTube eligibility uses separate feature levels</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-bold text-slate-950">Expanded YPP: earlier feature access</h3>
                  <p className="mt-3 leading-7 text-slate-700">In eligible countries or regions, the published threshold is 500 subscribers, 3 valid public uploads in the last 90 days, and either 3,000 qualified watch hours in the last 12 months or 3 million qualified Shorts views in the last 90 days. This level provides earlier access to eligible fan-funding and Shopping features; it is separate from the ad-revenue threshold.</p>
                </article>
                <article className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-bold text-slate-950">YPP ad revenue sharing</h3>
                  <p className="mt-3 leading-7 text-slate-700">The published threshold is 1,000 subscribers and either 4,000 qualified watch hours in the last 12 months or 10 million qualified public Shorts views in the last 90 days. Meeting these numbers does not itself approve a channel; YouTube also checks its policies and application.</p>
                </article>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">The tool reads public subscriber and video fields only. It cannot read qualified watch hours, qualified Shorts views, country eligibility, or review status. See <a className="text-blue-800 underline" href="https://support.google.com/youtube/answer/13429240?hl=en">YouTube’s expanded YPP guidance</a> and <a className="text-blue-800 underline" href="https://support.google.com/youtube/answer/72851?hl=en">YPP eligibility guidance</a>.</p>
            </section>

            <section className="mt-12 rounded-2xl border border-blue-200 bg-blue-50 p-5" aria-labelledby="field-example">
              <h2 id="field-example" className="text-xl font-bold text-slate-950">Example of an actual API field</h2>
              <p className="mt-3 leading-7 text-slate-700"><code>statistics.subscriberCount</code> is the public subscriber-count field returned for a channel. It can be compared with the subscriber threshold, but it contains no watch-hour, Shorts-view eligibility, review, or payment data. No sample channel or invented count is used here.</p>
            </section>

            <section className="mt-12" aria-labelledby="verify-in-studio">
              <h2 id="verify-in-studio" className="text-2xl font-bold text-slate-950">Where to verify your own channel</h2>
              <p className="mt-3 leading-7 text-slate-700">Open <a className="text-blue-800 underline" href="https://studio.youtube.com/">YouTube Studio</a> and choose <strong>Earn</strong> to check your channel’s eligibility and application-review status. This public tool cannot read those private account details.</p>
            </section>

            <section className="mt-12" aria-labelledby="checker-faq">
              <h2 id="checker-faq" className="text-2xl font-bold text-slate-950">YouTube checker FAQ</h2>
              <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
                {faq.map(({ question, answer }) => <details className="py-4" key={question}><summary className="min-h-11 cursor-pointer py-2 font-semibold text-slate-900">{question}</summary><p className="pb-2 leading-7 text-slate-700">{answer}</p></details>)}
              </div>
            </section>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:sticky lg:top-6" aria-labelledby="related-sidebar-title">
            <h2 id="related-sidebar-title" className="text-lg font-bold text-slate-950">Related channel checks</h2>
            <ul className="mt-3 space-y-2">
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/tools/monetization-checker/">Review what public YouTube signals can show</Link></li>
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/tools/is-this-channel-monetized/">Read the new-channel walkthrough</Link></li>
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/blog/youtube-monetization-requirements-2026/">Review current YouTube monetization requirements</Link></li>
            </ul>
          </aside>
        </div>
      </main>
    </>
  );
}

