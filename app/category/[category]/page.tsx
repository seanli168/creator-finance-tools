export const dynamicParams = false;

import Link from '@/components/CanonicalLink';
import { Metadata } from 'next';
import { blogPosts } from '@/app/data/blogData';

export async function generateStaticParams() {
  const categories = [
    ...new Set(blogPosts.map((post) => post.category.toLowerCase())),
  ];

  return categories.map((category) => ({
    category: category.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;

  return {
    alternates: { canonical: `/category/${encodeURIComponent(category.toLowerCase())}/` },
    title: `${category} Creator RPM (2026)`,
    description: `Explore RPM rates and monetization strategies for ${category} creators.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  const posts = blogPosts.filter(
    (post) => post.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold capitalize">
        {category} Creator RPM
      </h1>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="border rounded-2xl p-6"
          >
            <h2 className="text-2xl font-semibold">
              {post.title}
            </h2>

            <p className="mt-4">
              {post.description}
            </p>

            <p className="mt-6 text-2xl font-bold">
              {post.rpm}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}