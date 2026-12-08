import Link from '@/components/CanonicalLink';
import ChannelChecker from '@/components/youtube-checker/ChannelChecker';

export const metadata = {
  alternates: { canonical: '/tools/monetization-checker/' },
  title: 'Monetization Checker | Creator Finance Tools',
  description: 'A monetization checker for the broad creator-channel question, with a transparent public-data check and clear limits on what it can confirm.',
  openGraph: {
    title: 'Monetization Checker | Creator Finance Tools',
    description: 'Explore whether a creator channel shows public monetization signals and learn what a channel owner must verify privately.',
    url: 'https://creatorfinancehub.com/tools/monetization-checker/',
    siteName: 'Creator Finance Tools',
    type: 'website',
  },
};

const faq = [
  { question: 'Can a monetization checker tell me exactly what a creator earns?', answer: 'No. Public channel information does not expose private revenue, RPM, ad fill, or account-level payment records. This page checks visible YouTube counts only.' },
  { question: 'What does the checker use to make its threshold result?', answer: 'It reads subscriber and public video totals from YouTube Data API and compares the subscriber figure with 1,000. The result describes a public threshold, not a confirmed earnings state.' },
  { question: 'Does seeing ads prove that the channel receives ad revenue?', answer: 'No. Ads can appear in situations that do not establish a creator’s revenue share. A public checker should not use an ad impression as proof of earnings.' },
  { question: 'Can I check a channel from another social network?', answer: 'This tool currently accepts YouTube channel links, handles, and IDs because its count source is YouTube Data API. It does not claim results for other platforms.' },
  { question: 'Where can I check my own new channel step by step?', answer: 'The first-person channel guide walks through public eligibility signs and points out what still needs to be checked privately in YouTube Studio.' },
];

export default function MonetizationCheckerPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">Creator channel public-data tool</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Monetization Checker: Is This Channel Earning?</h1>
            <p className="mt-3 max-w-3xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-base font-semibold leading-7 text-amber-950">This tool checks YouTube only. Other platforms are not supported yet.</p>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">Wondering whether a creator channel shows signs of monetization? This page gives the broad answer in context, then checks the public YouTube counts available to this tool. It cannot see private earnings or certify that a creator is earning.</p>
            <div className="mt-6"><ChannelChecker description="Use the profile lookup to see a creator’s public audience size and public video total alongside the latest upload date." limitNote="The returned figures describe public YouTube data. They cannot show creator payments, account review, or monetization on another platform." /></div>
            <section className="mt-12" aria-labelledby="meaning-of-result">
              <h2 id="meaning-of-result" className="text-2xl font-bold text-slate-950">Read the result as a public threshold</h2>
              <p className="mt-3 leading-7 text-slate-700">A result below 1,000 indicates the returned public count is under that line; a result at or above it shows the channel has crossed that subscriber threshold. Neither result tells you whether a review passed, which features are active, or what money was paid.</p>
              <p className="mt-3 leading-7 text-slate-700">For a YouTube-specific count and upload breakdown, open the <Link className="text-blue-800 underline" href="/tools/youtube-monetization-checker/">YouTube monetization checker</Link>. If this is your own recently started channel, the <Link className="text-blue-800 underline" href="/tools/is-this-channel-monetized/">new-channel check</Link> focuses on the questions a first-time creator usually has.</p>
            </section>
            <section className="mt-12" aria-labelledby="general-faq">
              <h2 id="general-faq" className="text-2xl font-bold text-slate-950">Monetization checker FAQ</h2>
              <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
                {faq.map(({ question, answer }) => <details className="py-4" key={question}><summary className="min-h-11 cursor-pointer py-2 font-semibold text-slate-900">{question}</summary><p className="pb-2 leading-7 text-slate-700">{answer}</p></details>)}
              </div>
            </section>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:sticky lg:top-6" aria-labelledby="related-sidebar-title">
            <h2 id="related-sidebar-title" className="text-lg font-bold text-slate-950">Related checks</h2>
            <ul className="mt-3 space-y-2">
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/tools/youtube-monetization-checker/">See YouTube public channel counts</Link></li>
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/tools/is-this-channel-monetized/">Check your new channel questions</Link></li>
            </ul>
          </aside>
        </div>
      </main>
    </>
  );
}
