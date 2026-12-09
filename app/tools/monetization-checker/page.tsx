import Link from '@/components/CanonicalLink';
import ChannelChecker from '@/components/youtube-checker/ChannelChecker';

export const metadata = {
  alternates: { canonical: '/tools/monetization-checker/' },
  title: 'Monetization Checker: Public YouTube Signals | Creator Finance Tools',
  description: 'See what public YouTube channel signals can show and why they cannot prove that a creator receives revenue.',
  openGraph: {
    title: 'Monetization Checker: Public YouTube Signals | Creator Finance Tools',
    description: 'Interpret public YouTube counts without treating them as proof of YPP approval or creator earnings.',
    url: 'https://creatorfinancehub.com/tools/monetization-checker/',
    siteName: 'Creator Finance Tools',
    type: 'website',
  },
};

const faq = [
  {
    question: 'Does an ad on a video prove the creator receives a share?',
    answer: 'No. YouTube can serve ads on content without establishing that the channel owner receives an ad-revenue share. An ad is not proof of the creator’s payment status.',
  },
  {
    question: 'How can I check monetization status on my own channel?',
    answer: 'Open YouTube Studio and select Earn. That private account area shows your eligibility and application-review status. This public checker cannot access it.',
  },
  {
    question: 'Can this checker review channels on other platforms?',
    answer: 'No. The input and public fields come from YouTube Data API. This page checks YouTube channel signals only; it does not query other social platforms.',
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

export default function MonetizationCheckerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">Public YouTube signal guide</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Monetization Checker: Are Public YouTube Signals Proof?</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">This page interprets public YouTube channel signals and answers whether they prove that a creator earns: they do not. The checker reads public YouTube fields only; it does not query other platforms, YouTube Studio, or private revenue records.</p>
            <div className="mt-6"><ChannelChecker description="Review the public subscriber total, public video total, and date of the latest public upload returned for a YouTube channel." limitNote="These fields describe public channel information. None is a watch-time total, an approval notice, or a creator payment record." /></div>

            <section className="mt-12" aria-labelledby="signal-steps">
              <h2 id="signal-steps" className="text-2xl font-bold text-slate-950">Read the public signals in three steps</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-slate-700">
                <li>Paste a YouTube channel URL, @handle, or channel ID. This checker accepts these YouTube inputs only.</li>
                <li>Review the public channel fields and upload date listed below. The lookup does not use private analytics or payment records.</li>
                <li>Use the result only as a public subscriber-threshold classification. The fields can describe channel size and recent public uploads; they cannot establish watch-hour eligibility, a passed review, or creator earnings.</li>
              </ol>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-slate-900"><tr><th className="p-4 font-semibold">Displayed result</th><th className="p-4 font-semibold">Public data source</th></tr></thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Channel name</th><td className="p-4"><code>channels.list</code> → <code>snippet.title</code></td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Channel ID and link</th><td className="p-4"><code>channels.list</code> → <code>id</code>; the link is formed from that ID</td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Subscriber and public video counts</th><td className="p-4"><code>channels.list</code> → <code>statistics.subscriberCount</code> and <code>statistics.videoCount</code></td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Latest public upload date</th><td className="p-4"><code>contentDetails.relatedPlaylists.uploads</code>, then <code>playlistItems</code> and <code>videos.list</code> → <code>snippet.publishedAt</code></td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Tier and basis</th><td className="p-4">Derived from the returned <code>subscriberCount</code> compared with 1,000</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12" aria-labelledby="signal-limits">
              <h2 id="signal-limits" className="text-2xl font-bold text-slate-950">What public signals can and cannot prove</h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
                  <thead className="bg-slate-50 text-slate-900"><tr><th className="p-4 font-semibold">Observed item</th><th className="p-4 font-semibold">Reasonable reading</th><th className="p-4 font-semibold">Not proven by this item</th></tr></thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Subscriber count at or above 1,000</th><td className="p-4">The channel crossed one public subscriber threshold.</td><td className="p-4">It does not equal complete eligibility or a successful YPP review.</td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Public video count</th><td className="p-4">The API returned this number of public videos.</td><td className="p-4">It does not equal qualified public watch hours.</td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Ads visible on a video</th><td className="p-4">An ad was shown in that viewing context.</td><td className="p-4">It does not prove the creator receives a revenue share.</td></tr>
                    <tr><th scope="row" className="p-4 font-semibold text-slate-900">Any public API fields</th><td className="p-4">A limited snapshot of public channel information.</td><td className="p-4">It is not private eligibility, approval, watch-time, or revenue data.</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12" aria-labelledby="qualification-levels">
              <h2 id="qualification-levels" className="text-2xl font-bold text-slate-950">Two different YouTube eligibility levels</h2>
              <p className="mt-3 leading-7 text-slate-700">A subscriber count is only one part of either level. YouTube also applies location, account, policy, feature, and review requirements.</p>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <article className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-bold text-slate-950">Expanded YPP: earlier access</h3>
                  <p className="mt-3 leading-7 text-slate-700">For eligible countries or regions: 500 subscribers, 3 valid public uploads in the last 90 days, and either 3,000 qualified watch hours in the last 12 months or 3 million qualified Shorts views in the last 90 days. This level can unlock eligible fan-funding and Shopping features; it is not the ad-revenue-sharing threshold.</p>
                </article>
                <article className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-bold text-slate-950">YPP ad-revenue sharing</h3>
                  <p className="mt-3 leading-7 text-slate-700">The published threshold is 1,000 subscribers and either 4,000 qualified watch hours in the last 12 months or 10 million qualified public Shorts views in the last 90 days. YouTube still reviews the channel; meeting the numbers alone does not guarantee acceptance.</p>
                </article>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">The public fields returned here do not include qualified watch hours, qualified Shorts views, or private review status. Compare the two levels in <a className="text-blue-800 underline" href="https://support.google.com/youtube/answer/13429240?hl=en">YouTube’s expanded YPP guidance</a> and its <a className="text-blue-800 underline" href="https://support.google.com/youtube/answer/72851?hl=en">YPP eligibility guidance</a>.</p>
            </section>

            <section className="mt-12 rounded-2xl border border-blue-200 bg-blue-50 p-5" aria-labelledby="signal-field-example">
              <h2 id="signal-field-example" className="text-xl font-bold text-slate-950">Example of a real public field</h2>
              <p className="mt-3 leading-7 text-slate-700"><code>statistics.videoCount</code> is the public video-total field returned by YouTube Data API for a channel. It counts videos, not their viewing duration, qualified watch hours, ad eligibility, or revenue. No sample channel or invented count is used.</p>
            </section>

            <section className="mt-12" aria-labelledby="verify-earn">
              <h2 id="verify-earn" className="text-2xl font-bold text-slate-950">Where to verify your own status</h2>
              <p className="mt-3 leading-7 text-slate-700">For your own channel, open <a className="text-blue-800 underline" href="https://studio.youtube.com/">YouTube Studio</a> and select <strong>Earn</strong>. That private page is where YouTube shows eligibility and application-review status; this public checker cannot read it.</p>
            </section>

            <section className="mt-12" aria-labelledby="public-signal-faq">
              <h2 id="public-signal-faq" className="text-2xl font-bold text-slate-950">Public monetization signals FAQ</h2>
              <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
                {faq.map(({ question, answer }) => <details className="py-4" key={question}><summary className="min-h-11 cursor-pointer py-2 font-semibold text-slate-900">{question}</summary><p className="pb-2 leading-7 text-slate-700">{answer}</p></details>)}
              </div>
            </section>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:sticky lg:top-6" aria-labelledby="related-sidebar-title">
            <h2 id="related-sidebar-title" className="text-lg font-bold text-slate-950">Related channel checks</h2>
            <ul className="mt-3 space-y-2">
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/tools/youtube-monetization-checker/">Check a channel’s public subscriber threshold</Link></li>
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/tools/is-this-channel-monetized/">Follow the new-channel walkthrough</Link></li>
            </ul>
          </aside>
        </div>
      </main>
    </>
  );
}

