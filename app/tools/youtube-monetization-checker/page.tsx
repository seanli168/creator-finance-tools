import Link from '@/components/CanonicalLink';
import Checker from './Checker';

export const metadata = {
  alternates: { canonical: '/tools/youtube-monetization-checker/' },
  title: 'YouTube Monetization Checker - Creator Finance Tools',
  description: 'Check public YouTube channel signals such as subscribers, videos, membership entry, ad metadata, and paid-promotion disclosures. Public signals cannot confirm YPP approval or revenue.',
  openGraph: {
    title: 'YouTube Monetization Checker - Creator Finance Tools',
    description: 'Review public channel and video signals without claiming access to YouTube Studio or private earnings data.',
    url: 'https://creatorfinancehub.com/tools/youtube-monetization-checker/',
    siteName: 'Creator Finance Tools',
    type: 'website',
  },
};

const relatedPages = [
  {
    href: '/tools/rpm-calculator/',
    title: 'Estimate earnings with the RPM calculator',
  },
  {
    href: '/tools/youtube-money-calculator/',
    title: 'Estimate YouTube earnings with your own inputs',
  },
  {
    href: '/blog/youtube-monetization-requirements-2026/',
    title: 'Review YouTube monetization requirements',
  },
  {
    href: '/blog/youtube-monetization-approved-not-earning/',
    title: 'Understand why approval may not mean earnings yet',
  },
];

const faq = [
  {
    question: 'How does this checker decide whether a channel is monetized?',
    answer: 'It does not certify channel monetization. It reads five public signal types and reports what it could and could not retrieve. YouTube Studio and private YPP status are not available to this public-page check.',
  },
  {
    question: 'Why can an ad appear on a video when a creator is not earning from it?',
    answer: 'YouTube may serve ads on content even when the channel is not eligible to receive a share. An ad marker is therefore not proof of creator revenue.',
  },
  {
    question: 'Can subscriber and video counts prove YouTube Partner Program approval?',
    answer: 'No. Public counts do not show qualified watch hours, policy review, module acceptance, or the channel’s current YPP application state.',
  },
  {
    question: 'Why does the checker sometimes say it cannot read a signal?',
    answer: 'A channel may hide counts, YouTube may change its page markup, or a public request may be blocked or incomplete. The result lists the pages it tried and leaves unreadable signals as unavailable.',
  },
  {
    question: 'Does a paid-promotion disclosure mean YouTube ad monetization is enabled?',
    answer: 'No. A paid-promotion disclosure identifies a commercial relationship on that video; it does not prove YPP approval or YouTube ad-revenue sharing.',
  },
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
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">Free public-signal check</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">YouTube Monetization Checker</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">Enter a channel URL, @handle, or channel ID. Check the public signals the page can read.</p>
            <div className="mt-6">
              <Checker />
            </div>
            <section className="mt-12" aria-labelledby="how-it-works">
              <h2 id="how-it-works" className="text-2xl font-bold text-slate-950">What this check can and cannot tell you</h2>
              <p className="mt-3 leading-7 text-slate-700">The checker looks for public subscribers and video counts, a visible membership entry, ad-placement metadata on up to three recent public videos, and paid-promotion disclosures. Each result lists what it read for each signal and flags anything unavailable. Public counts help describe the channel; they do not establish whether a channel is approved or currently earning from YouTube.</p>
              <p className="mt-3 leading-7 text-slate-700">YouTube says ads may appear on content even when the channel is not yet eligible to receive a revenue share. Membership and sponsorship signals also refer to different features. The result therefore avoids turning one signal into a blanket monetized/not-monetized claim.</p>
            </section>
            <section className="mt-12" aria-labelledby="checker-faq">
              <h2 id="checker-faq" className="text-2xl font-bold text-slate-950">YouTube monetization checker FAQ</h2>
              <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
                {faq.map(({ question, answer }) => (
                  <details className="py-4" key={question}>
                    <summary className="min-h-11 cursor-pointer py-2 font-semibold text-slate-900">{question}</summary>
                    <p className="pb-2 leading-7 text-slate-700">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
            <section className="mt-12 border-t border-slate-200 pt-8" aria-labelledby="related-footer-title">
              <h2 id="related-footer-title" className="text-xl font-bold text-slate-950">More YouTube monetization tools and guides</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {relatedPages.map((item) => (
                  <li key={item.href}><Link className="inline-flex min-h-11 items-center rounded-md text-blue-800 underline underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700" href={item.href}>{item.title}</Link></li>
                ))}
              </ul>
            </section>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:sticky lg:top-6" aria-labelledby="related-sidebar-title">
            <h2 id="related-sidebar-title" className="text-lg font-bold text-slate-950">Related in this cluster</h2>
            <ul className="mt-3 space-y-2">
              {relatedPages.map((item) => (
                <li key={item.href}><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4 hover:text-blue-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700" href={item.href}>{item.title}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </main>
    </>
  );
}

