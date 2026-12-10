import Link from '@/components/CanonicalLink';

export const metadata = {
  alternates: { canonical: '/' },
  title:
    'Creator Finance Tools - RPM, CPM & Earnings Calculators',

  description:
    'Free calculators to estimate creator earnings with your own inputs and compare RPM and CPM across YouTube, TikTok, and more.',
};

const coreTools = [
  {
    title: 'RPM Calculator',
    href: '/tools/rpm-calculator',
    description:
      'Calculate RPM using revenue and views.',
  },
  {
    title: 'YouTube Money Calculator',
    href: '/tools/youtube-money-calculator',
    description:
      'Estimate YouTube earnings using views and CPM.',
  },
  {
    title: 'YouTube Monetization Checker',
    href: '/tools/youtube-monetization-checker',
    description:
      'Compare a public YouTube subscriber count with the 1,000-subscriber line.',
  },
  {
    title: 'Monetization Checker',
    href: '/tools/monetization-checker',
    description:
      'Check a creator channel’s public YouTube subscriber count and threshold.',
  },
  {
    title: 'Is This Channel Monetized?',
    href: '/tools/is-this-channel-monetized',
    description:
      'Review a new channel’s public count and what you still need to check in Studio.',
  },
  {
    title: 'CPM Calculator',
    href: '/tools/cpm-calculator',
    description:
      'Calculate CPM based on ad spend and impressions.',
  },
  {
    title: 'TikTok RPM Calculator',
    href: '/tools/tiktok-rpm-calculator',
    description:
      'Calculate TikTok RPM from views and revenue.',
  },
  {
    title: 'TikTok Money Calculator',
    href: '/tools/tiktok-money-calculator',
    description:
      'Estimate TikTok creator earnings and RPM.',
  },
  {
    title: 'Creator Earnings Calculator',
    href: '/tools/creator-earnings-calculator',
    description:
      'Estimate creator revenue across platforms.',
  },
];

const secondaryTools = [
  {
    title: 'Instagram Earnings Calculator',
    href: '/tools/instagram-earnings-calculator',
    description:
      'Estimate Instagram sponsorship earnings.',
  },
  {
    title: 'Engagement Rate Calculator',
    href: '/tools/engagement-rate-calculator',
    description:
      'Calculate social media engagement rate.',
  },
];

const latestPosts = [
  {
    title: 'How Much Does TikTok Pay Per 1000 Views?',
    href: '/blog/how-much-does-tiktok-pay',
  },
  {
    title: 'YouTube RPM vs CPM Explained',
    href: '/blog/rpm-vs-cpm',
  },
  {
    title: 'How Creators Make Passive Income Online',
    href: '/blog/how-creators-make-passive-income',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">

      {/* HERO */}
      <section
        aria-labelledby="home-hero-title"
        className="grid gap-8 overflow-hidden rounded-[2rem] bg-slate-950 px-5 py-8 text-white shadow-xl sm:px-9 sm:py-11 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-center lg:gap-10 lg:px-12 lg:py-12"
      >
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-lime-200">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime-300" />
            Free creator calculators
          </p>

          <h1
            id="home-hero-title"
            className="mt-4 text-[clamp(2.25rem,9vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.045em]"
          >
            Estimate what your creator views could earn.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
            Use your own inputs to estimate YouTube and TikTok earnings, compare RPM and CPM, and explore creator monetization across platforms.
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-300">
            Estimates are directional; actual payouts vary by channel and audience.
          </p>

          <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row">
            <Link
              href="/tools/youtube-money-calculator"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-lime-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-200"
            >
              Estimate YouTube earnings
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/tools"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Browse all calculators
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2 text-sm text-slate-200" aria-label="Calculator features">
            <li className="rounded-full border border-white/15 px-3 py-1.5">Free to use</li>
            <li className="rounded-full border border-white/15 px-3 py-1.5">RPM &amp; CPM</li>
            <li className="rounded-full border border-white/15 px-3 py-1.5">YouTube · TikTok · Instagram</li>
          </ul>
        </div>

        <aside className="hidden rounded-2xl border border-white/15 bg-white/5 p-5 lg:block" aria-labelledby="quick-start-title">
          <h2 id="quick-start-title" className="text-lg font-semibold">Start with a calculator</h2>
          <p className="mt-1 text-sm leading-6 text-slate-300">Choose the metric you already have.</p>
          <div className="mt-4 space-y-3">
            {[
              coreTools.find((tool) => tool.href === '/tools/youtube-money-calculator')!,
              coreTools.find((tool) => tool.href === '/tools/rpm-calculator')!,
              coreTools.find((tool) => tool.href === '/tools/cpm-calculator')!,
            ].map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="block rounded-xl border border-white/10 bg-slate-900/60 p-3 transition hover:border-lime-200/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-200"
              >
                <span className="block font-semibold text-white">{tool.title}</span>
                <span className="mt-1 block text-sm leading-5 text-slate-300">{tool.description}</span>
              </Link>
            ))}
          </div>
        </aside>
      </section>
      <section className="mt-16 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8" aria-labelledby="youtube-publishing-title">
        <h2 id="youtube-publishing-title" className="text-2xl font-bold">YouTube publishing</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-700">
          Creator Finance Tools also operates a private, owner-managed utility to upload its own videos to its YouTube channel.
          It uses Google authorization only for video uploads; it does not read channel analytics or earnings data.
        </p>
        <p className="mt-3 text-sm text-slate-700">
          <Link href="/privacy-policy/" className="underline">Privacy policy</Link>
          {' · '}
          <Link href="/terms-of-service/" className="underline">Terms of service</Link>
        </p>
      </section>
      {/* CORE TOOLS */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold mb-8">
          Core Monetization Tools
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {coreTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="border rounded-2xl p-8 hover:border-black transition"
            >
              <h3 className="text-2xl font-semibold">
                {tool.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* SECONDARY TOOLS */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold mb-8">
          Social Media Tools
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {secondaryTools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="border rounded-2xl p-8 hover:border-black transition"
            >
              <h3 className="text-2xl font-semibold">
                {tool.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

{/* FEATURED GUIDES */}

<section className="mt-24">
  <h2 className="text-4xl font-bold">
    Creator Monetization Guides
  </h2>

  <p className="mt-4 text-lg text-gray-600 max-w-3xl">
    Learn how creators earn money on YouTube, TikTok,
    affiliate marketing, and digital content platforms.
  </p>

  <div className="grid md:grid-cols-2 gap-8 mt-10">


<Link
  href="/youtube-rpm-guide"
  className="border rounded-2xl p-8 hover:border-black transition"
>
  <h3 className="text-2xl font-semibold">
    YouTube RPM Guide
  </h3>

  <p className="mt-4 text-gray-600">
    Understand RPM, CPM, and how YouTube creators
    maximize revenue.
  </p>
</Link>

<Link
  href="/youtube-monetization"
  className="border rounded-2xl p-8 hover:border-black transition"
>
  <h3 className="text-2xl font-semibold">
    YouTube Monetization Guide
  </h3>

  <p className="mt-4 text-gray-600">
    Learn every revenue stream available to
    YouTube creators.
  </p>
</Link>

<Link
  href="/tiktok-monetization"
  className="border rounded-2xl p-8 hover:border-black transition"
>
  <h3 className="text-2xl font-semibold">
    TikTok Monetization Guide
  </h3>

  <p className="mt-4 text-gray-600">
    Discover how TikTok creators earn through
    RPM, rewards, sponsorships, and affiliates.
  </p>
</Link>

<Link
  href="/affiliate-marketing-guide"
  className="border rounded-2xl p-8 hover:border-black transition"
>
  <h3 className="text-2xl font-semibold">
    Affiliate Marketing Guide
  </h3>

  <p className="mt-4 text-gray-600">
    Learn how creators generate passive income
    through affiliate marketing.
  </p>
</Link>


  </div>
</section>

      {/* LATEST BLOG POSTS */}
      <section className="mt-24 max-w-4xl">
        <h2 className="text-4xl font-bold">
          Latest Creator Insights
        </h2>

        <div className="mt-8 space-y-6">
          {latestPosts.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="block text-xl text-blue-600 hover:underline"
            >
              {post.title}
            </Link>
          ))}
        </div>
      </section>

      {/* SEO CONTENT */}
      <section className="mt-24 max-w-4xl">
        <h2 className="text-4xl font-bold">
          What Are Creator Finance Tools?
        </h2>

        <p className="mt-8 text-lg text-gray-700 leading-8">
          Creator finance tools help YouTubers, TikTok
          creators, influencers, and publishers estimate
          their earnings using RPM and CPM metrics.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-8">
          These tools are widely used to analyze content
          monetization performance and improve revenue
          strategies.
        </p>

        <p className="mt-6 text-lg text-gray-700 leading-8">
          RPM (Revenue Per Mille) and CPM (Cost Per Mille)
          are key metrics in digital advertising and creator
          monetization.
        </p>
      </section>

    </main>
  );
}
