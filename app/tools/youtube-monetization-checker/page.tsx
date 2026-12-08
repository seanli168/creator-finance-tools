import Link from '@/components/CanonicalLink';
import Checker from './Checker';

export const metadata = {
  alternates: { canonical: '/tools/youtube-monetization-checker/' },
  title: 'YouTube Monetization Checker - Creator Finance Tools',
  description: 'Check a YouTube channel’s public subscriber and video counts against the 1,000-subscriber threshold. Public counts do not show YPP approval.',
  openGraph: {
    title: 'YouTube Monetization Checker - Creator Finance Tools',
    description: 'Review public YouTube channel counts and the latest upload without claiming access to private YPP status.',
    url: 'https://creatorfinancehub.com/tools/youtube-monetization-checker/',
    siteName: 'Creator Finance Tools',
    type: 'website',
  },
};

const relatedPages = [
  { href: '/tools/monetization-checker/', title: 'Use the broader monetization checker' },
  { href: '/tools/is-this-channel-monetized/', title: 'Ask whether this channel is monetized' },
  { href: '/tools/rpm-calculator/', title: 'Estimate creator earnings with RPM' },
  { href: '/blog/youtube-monetization-requirements-2026/', title: 'Review YouTube monetization requirements' },
];

const faq = [
  { question: 'What does “reached the threshold” mean here?', answer: 'It means the public subscriber count returned by YouTube Data API is at least 1,000. It is a threshold check only; it does not show whether the channel has completed review or joined YPP.' },
  { question: 'Why can’t this page confirm ad revenue?', answer: 'YPP application decisions, accepted terms, and private revenue reporting are not exposed by this public channel lookup. A public count cannot reveal those account states.' },
  { question: 'Why might a subscriber count look rounded?', answer: 'YouTube returns counts above 1,000 rounded down to three significant figures. The checker displays the API value rather than inventing a more precise count.' },
  { question: 'Which videos are included in the channel total?', answer: 'The YouTube Data API’s channel videoCount represents public uploads. Private and unlisted videos are not included in the public total.' },
  { question: 'What should I read if I need a general monetization check?', answer: 'Start with the broader monetization checker for the general question, or use the first-person channel page if you are checking your own new channel. Both explain the limits of public data.' },
];

export default function YouTubeMonetizationCheckerPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">YouTube public channel lookup</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">YouTube Monetization Checker</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">Enter a channel URL, @handle, or channel ID to see public counts beside the 1,000-subscriber threshold. The result does not disclose YPP approval or earnings.</p>
            <div className="mt-6"><Checker /></div>
            <section className="mt-12" aria-labelledby="public-counts">
              <h2 id="public-counts" className="text-2xl font-bold text-slate-950">What a public count can answer</h2>
              <p className="mt-3 leading-7 text-slate-700">YouTube Data API returns the channel’s public subscriber count, public video count, and uploads playlist. This page uses those fields to show whether the subscriber count is below or at least 1,000; it does not infer an application decision.</p>
              <p className="mt-3 leading-7 text-slate-700">Use the <Link className="text-blue-800 underline" href="/tools/monetization-checker/">general monetization checker</Link> for the wider “does this channel earn?” question, or the <Link className="text-blue-800 underline" href="/tools/is-this-channel-monetized/">new-channel walkthrough</Link> if you are checking your own first eligibility steps.</p>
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
            <ul className="mt-3 space-y-2">{relatedPages.map((item) => <li key={item.href}><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href={item.href}>{item.title}</Link></li>)}</ul>
          </aside>
        </div>
      </main>
    </>
  );
}
