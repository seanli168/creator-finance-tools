import Link from '@/components/CanonicalLink';
import Image from 'next/image';
import ChannelChecker from '@/components/youtube-checker/ChannelChecker';

export const metadata = {
  alternates: { canonical: '/tools/is-this-channel-monetized/' },
  title: 'Is This Channel Monetized? A YouTube Check for New Creators',
  description: 'A first-person guide for new YouTube creators: check public counts, understand the 1,000-subscriber line, and know what to verify in Studio.',
  openGraph: {
    title: 'Is This Channel Monetized? A YouTube Check for New Creators',
    description: 'Check what a new creator can learn from public channel data and what only their own Studio can confirm.',
    url: 'https://creatorfinancehub.com/tools/is-this-channel-monetized/',
    siteName: 'Creator Finance Tools',
    type: 'website',
  },
};

const faq = [
  { question: 'I just started my channel. Can this page tell me if I am earning yet?', answer: 'It can read your public counts and show whether the subscriber count has reached 1,000. Only your private YouTube Studio and account notices can show your application and earnings state.' },
  { question: 'What should I enter for my own channel?', answer: 'Paste the channel homepage URL, type the @handle, or enter the UC channel ID. The checker resolves it with YouTube Data API and does not save the input.' },
  { question: 'If my subscriber count passes 1,000, am I automatically approved?', answer: 'No. A public threshold is only one piece of eligibility. YouTube’s review, policy requirements, and account setup are not included in this lookup.' },
  { question: 'Why does the displayed subscriber total not match my exact Studio number?', answer: 'YouTube rounds API subscriber totals above 1,000 down to three significant figures. Your private Studio view may show a more precise count than this public API value.' },
  { question: 'Where do I look for my actual application decision?', answer: 'Open YouTube Studio and review the Earn area and any account messages. This public tool cannot access your creator account or inspect those private screens.' },
];

export default function IsThisChannelMonetizedPage() {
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
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-800">For a channel you just launched</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Is This YouTube Channel Monetized?</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">If this is your first channel, begin with the public count check below. It can show how your channel sits against the 1,000-subscriber line, while your own Studio remains the place to confirm review and earnings details.</p>
            <div className="mt-6"><ChannelChecker description="Paste your channel home link or handle to get a quick snapshot of its published statistics and most recent public upload." limitNote="Treat this as a starting point for your own review. Your private Earn status and application messages remain in YouTube Studio." /></div>
            <figure className="mt-8">
              <Image src="/images/new-creator-monetization-check-flow.svg" alt="Flow from entering a YouTube channel URL, handle, or ID through a public subscriber count check to private eligibility confirmation in Studio Earn" width={1200} height={420} unoptimized className="h-auto w-full rounded-2xl border border-slate-200" />
              <figcaption className="mt-2 text-sm leading-6 text-slate-600">Public counts can orient you; your own Studio shows eligibility and application status.</figcaption>
            </figure>
            <section className="mt-12" aria-labelledby="new-channel-next-steps">
              <h2 id="new-channel-next-steps" className="text-2xl font-bold text-slate-950">What to do after checking your channel</h2>
              <p className="mt-3 leading-7 text-slate-700">Treat the public result as an orientation point. Check your eligibility progress in Studio, read the requirements for the path available to your channel, and follow any account-specific prompts there. Subscriber count alone does not complete those steps.</p>
              <p className="mt-3 leading-7 text-slate-700">For a broader question about creator channels, compare with the <Link className="text-blue-800 underline" href="/tools/monetization-checker/">monetization checker overview</Link>. To inspect only YouTube’s publicly returned figures and latest upload, use the <Link className="text-blue-800 underline" href="/tools/youtube-monetization-checker/">YouTube channel checker</Link>.</p>
            </section>
            <section className="mt-12" aria-labelledby="first-channel-faq">
              <h2 id="first-channel-faq" className="text-2xl font-bold text-slate-950">New creator FAQ</h2>
              <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
                {faq.map(({ question, answer }) => <details className="py-4" key={question}><summary className="min-h-11 cursor-pointer py-2 font-semibold text-slate-900">{question}</summary><p className="pb-2 leading-7 text-slate-700">{answer}</p></details>)}
              </div>
            </section>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:sticky lg:top-6" aria-labelledby="related-sidebar-title">
            <h2 id="related-sidebar-title" className="text-lg font-bold text-slate-950">More ways to check</h2>
            <ul className="mt-3 space-y-2">
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/tools/monetization-checker/">Ask the broader monetization question</Link></li>
              <li><Link className="inline-flex min-h-11 items-center rounded-md text-sm leading-5 text-blue-800 underline underline-offset-4" href="/tools/youtube-monetization-checker/">Review public YouTube channel counts</Link></li>
            </ul>
          </aside>
        </div>
      </main>
    </>
  );
}
