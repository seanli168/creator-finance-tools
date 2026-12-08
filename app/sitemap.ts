import { MetadataRoute } from 'next';

import { getAllPosts } from '@/lib/posts';

const baseUrl = 'https://creatorfinancehub.com';

function pageUrl(pathname: string) {
  const normalizedPath = pathname.toLowerCase().replace(/^\/+|\/+$/g, '');
  return normalizedPath ? `${baseUrl}/${normalizedPath}/` : `${baseUrl}/`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogUrls = posts.map((post) => ({
    url: pageUrl(`/blog/${post.slug}`),
    lastModified: new Date(),
  }));

  return [
    { url: pageUrl('/'), lastModified: new Date() },
    { url: pageUrl('/blog'), lastModified: new Date() },
    { url: pageUrl('/tools/rpm-calculator'), lastModified: new Date() },
    { url: pageUrl('/tools/youtube-money-calculator'), lastModified: new Date() },
    { url: pageUrl('/tools/youtube-monetization-checker'), lastModified: new Date() },
    { url: pageUrl('/tools/monetization-checker'), lastModified: new Date() },
    { url: pageUrl('/tools/is-this-channel-monetized'), lastModified: new Date() },
    { url: pageUrl('/tools/instagram-earnings-calculator'), lastModified: new Date() },
    ...blogUrls,
    { url: pageUrl('/tools/tiktok-money-calculator'), lastModified: new Date() },
    { url: pageUrl('/tools/cpm-calculator'), lastModified: new Date() },
  ];
}
