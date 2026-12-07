import Link from '@/components/CanonicalLink';
import { getAllPosts } from '@/lib/posts';
import { YOUTUBE_MONETIZATION_CLUSTERS } from '@/lib/youtube-monetization-clusters';

export const metadata = {
  alternates: { canonical: '/youtube-monetization/' },
  title:
    'YouTube Monetization Guide - How Creators Make Money on YouTube',
  description:
    'Learn how YouTube monetization works, including AdSense, RPM, CPM, affiliate marketing, memberships, sponsorships, and digital products.',
};

export default function YouTubeMonetizationPage() {
  const postsBySlug = new Map(getAllPosts().map((post) => [post.slug, post]));

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold">
        YouTube Monetization Guide
      </h1>

      <p className="mt-6 text-xl text-gray-600">
        Learn how creators earn money on YouTube and discover the most effective monetization strategies.
      </p>

      <section className="mt-16">
        <h2 className="text-3xl font-bold">
          Recommended Tools
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Link
            href="/tools/youtube-money-calculator"
            className="border rounded-xl p-6 hover:border-black transition"
          >
            <h3 className="font-semibold text-xl">
              YouTube Money Calculator
            </h3>
            <p className="mt-2 text-gray-600">
              Estimate YouTube earnings from views and CPM.
            </p>
          </Link>

          <Link
            href="/tools/rpm-calculator"
            className="border rounded-xl p-6 hover:border-black transition"
          >
            <h3 className="font-semibold text-xl">
              RPM Calculator
            </h3>
            <p className="mt-2 text-gray-600">
              Calculate revenue per 1,000 views.
            </p>
          </Link>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-bold">
          YouTube Monetization Clusters
        </h2>

        {YOUTUBE_MONETIZATION_CLUSTERS.map((cluster) => {
          const entry = postsBySlug.get(cluster.entrySlug);
          const supportingPosts = cluster.slugs
            .filter((slug) => slug !== cluster.entrySlug)
            .map((slug) => postsBySlug.get(slug))
            .filter((post) => post !== undefined);

          return (
            <section key={cluster.id} id={cluster.id} className="mt-12">
              <h3 className="text-2xl font-bold">
                {cluster.title}
              </h3>
              <p className="mt-3 text-gray-600">
                {cluster.description}
              </p>

              {entry && (
                <Link
                  href={`/blog/${entry.slug}/`}
                  className="block border rounded-xl p-6 mt-6 hover:border-black transition"
                >
                  <h4 className="font-semibold text-xl">
                    {entry.title}
                  </h4>
                  <p className="mt-2 text-gray-600">
                    {entry.description}
                  </p>
                </Link>
              )}

              <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3 mt-6">
                {supportingPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="text-blue-600 underline"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </section>

      <section className="mt-24 prose prose-lg max-w-none">
        <h2>How Does YouTube Monetization Work?</h2>
        <p>
          YouTube creators earn money through multiple revenue streams including advertising,
          memberships, affiliate marketing, sponsorships, and digital products.
        </p>

        <h2>YouTube Partner Program</h2>
        <p>
          The YouTube Partner Program allows eligible creators to monetize videos using Google AdSense.
        </p>

        <h2>Additional Revenue Sources</h2>
        <ul>
          <li>Affiliate marketing</li>
          <li>Brand sponsorships</li>
          <li>Channel memberships</li>
          <li>Digital products</li>
          <li>Online courses</li>
        </ul>

        <h2>How Much Do YouTubers Earn?</h2>
        <p>
          Earnings vary depending on niche, audience location, RPM, CPM, and additional monetization methods used by the creator.
        </p>
      </section>
    </main>
  );
}
