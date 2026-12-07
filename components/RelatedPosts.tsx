import Link from '@/components/CanonicalLink';
import { getAllPosts } from '@/lib/posts';
import { getYouTubeMonetizationCluster } from '@/lib/youtube-monetization-clusters';

export default function RelatedPosts({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const cluster = getYouTubeMonetizationCluster(currentSlug);
  const allPosts = getAllPosts();
  const postsBySlug = new Map(allPosts.map((post) => [post.slug, post]));

  const clusterSlugs = cluster?.slugs ?? [];
  const currentIndex = clusterSlugs.indexOf(currentSlug);
  const relatedSlugs = cluster
    ? Array.from({ length: Math.min(4, clusterSlugs.length - 1) }, (_, offset) =>
        clusterSlugs[(currentIndex + offset + 1) % clusterSlugs.length],
      )
    : [];

  const posts = cluster
    ? relatedSlugs.map((slug) => postsBySlug.get(slug)).filter((post) => post !== undefined)
    : allPosts.filter((post) => post.slug !== currentSlug).slice(0, 4);

  if (posts.length === 0) return null;

  return (
    <section className="mt-24">
      <h2 className="text-3xl font-bold">
        Related Articles
      </h2>

      <p className="mt-3 text-gray-600">
        {cluster
          ? `More guides in ${cluster.title.toLowerCase()}.`
          : 'More insights about creator monetization and earnings'}
      </p>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}/`}
            className="border rounded-xl p-6 hover:border-black transition group"
          >
            <h3 className="font-semibold text-lg group-hover:underline">
              {post.title}
            </h3>

            <p className="text-gray-500 mt-2 line-clamp-2">
              {post.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
