export type ChannelInputTarget = {
  lookup: Record<string, string>;
  fallbackName: string;
};

export function parseYouTubeChannelInput(input: string): ChannelInputTarget | null {
  const value = input.trim();
  if (/^UC[\w-]{22}$/.test(value)) return { lookup: { id: value }, fallbackName: value };
  if (/^@[\w.-]{2,100}$/.test(value)) return { lookup: { forHandle: value.slice(1) }, fallbackName: value };

  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    return null;
  }
  if (!['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname.toLowerCase())) return null;

  const segments = url.pathname.split('/').filter(Boolean);
  if (segments[0]?.startsWith('@') && /^@[\w.-]{2,100}$/.test(segments[0])) {
    return { lookup: { forHandle: segments[0].slice(1) }, fallbackName: segments[0] };
  }
  if (segments[0] === 'channel' && /^UC[\w-]{22}$/.test(segments[1] ?? '')) {
    return { lookup: { id: segments[1] }, fallbackName: segments[1] };
  }
  if (segments[0] === 'user' && /^[\w.-]{2,100}$/.test(segments[1] ?? '')) {
    return { lookup: { forUsername: segments[1] }, fallbackName: segments[1] };
  }
  return null;
}
