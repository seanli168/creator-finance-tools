export type CheckResult = {
  channelName: string;
  channelUrl: string;
  channelId: string;
  subscriberCount: number;
  videoCount: number;
  latestVideoDate: string;
  joinEntry: boolean;
  tier: '已开通' | '达到门槛' | '未达门槛';
  basis: string;
  note: string;
};

export class YouTubeCheckerError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

type YouTubeApiError = {
  error?: { message?: string; errors?: Array<{ reason?: string }> };
};

async function apiGet<T>(resource: string, params: Record<string, string>): Promise<T> {
  const key = process.env.YT_API_KEY;
  if (!key) throw new YouTubeCheckerError('The YouTube Data API key is not configured.', 503);

  const query = new URLSearchParams({ ...params, key });
  let response: Response;
  try {
    response = await fetch(`https://www.googleapis.com/youtube/v3/${resource}?${query}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new YouTubeCheckerError('YouTube Data API could not be reached. Please try again.', 502);
  }

  const payload = await response.json() as T & YouTubeApiError;
  if (!response.ok) {
    const reason = payload.error?.errors?.[0]?.reason;
    if (reason === 'quotaExceeded' || reason === 'dailyLimitExceeded' || response.status === 429) {
      throw new YouTubeCheckerError('YouTube API daily quota is exhausted. Please retry after the quota resets.', 429);
    }
    throw new YouTubeCheckerError('YouTube Data API could not read this channel. Check the input and try again.', 502);
  }
  return payload;
}

function inputTarget(input: string): { lookup: Record<string, string>; fallbackName: string } | null {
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

function membershipEntryFrom(html: string | null): boolean {
  if (!html) return false;
  return /joinButtonRenderer|membershipButtonRenderer|sponsorButtonRenderer|"label"\s*:\s*"Join"|"text"\s*:\s*\{\s*"simpleText"\s*:\s*"(?:Join|Become a member)"/i.test(html);
}

export async function checkPublicYouTubeChannel(input: string): Promise<CheckResult | null> {
  const target = inputTarget(input);
  if (!target) return null;

  const channelResponse = await apiGet<{
    items?: Array<{
      id: string;
      snippet?: { title?: string };
      statistics?: { subscriberCount?: string; videoCount?: string; hiddenSubscriberCount?: boolean };
      contentDetails?: { relatedPlaylists?: { uploads?: string } };
    }>;
  }>('channels', {
    part: 'snippet,statistics,contentDetails',
    ...target.lookup,
  });

  const channel = channelResponse.items?.[0];
  if (!channel) throw new YouTubeCheckerError('The YouTube Data API did not find a channel for that input.', 404);
  const rawSubscribers = channel.statistics?.subscriberCount;
  const rawVideos = channel.statistics?.videoCount;
  if (rawSubscribers == null || rawVideos == null) {
    throw new YouTubeCheckerError('The YouTube Data API did not return a public subscriber count and video count for this channel.', 422);
  }

  const subscriberCount = Number(rawSubscribers);
  const videoCount = Number(rawVideos);
  if (!Number.isFinite(subscriberCount) || !Number.isFinite(videoCount)) {
    throw new YouTubeCheckerError('The YouTube Data API returned counts in an unreadable format.', 502);
  }

  const uploads = channel.contentDetails?.relatedPlaylists?.uploads;
  let latestVideoDate = 'No public upload date was returned.';
  if (uploads) {
    const playlist = await apiGet<{ items?: Array<{ contentDetails?: { videoId?: string } }> }>('playlistItems', {
      part: 'contentDetails',
      playlistId: uploads,
      maxResults: '1',
    });
    const videoId = playlist.items?.[0]?.contentDetails?.videoId;
    if (videoId) {
      const videoResponse = await apiGet<{ items?: Array<{ snippet?: { publishedAt?: string } }> }>('videos', {
        part: 'snippet',
        id: videoId,
      });
      const publishedAt = videoResponse.items?.[0]?.snippet?.publishedAt;
      if (publishedAt) latestVideoDate = new Date(publishedAt).toISOString().slice(0, 10);
    }
  }

  let channelHtml: string | null = null;
  try {
    const response = await fetch(`https://www.youtube.com/channel/${channel.id}`, {
      cache: 'no-store',
      redirect: 'follow',
      signal: AbortSignal.timeout(8_000),
      headers: { 'Accept-Language': 'en-US,en;q=0.9' },
    });
    if (response.ok) channelHtml = await response.text();
  } catch {
    // Membership is a best-effort public page signal; API-backed counts remain available.
  }
  const joinEntry = membershipEntryFrom(channelHtml);
  const tier: CheckResult['tier'] = joinEntry
    ? '已开通'
    : subscriberCount >= 1_000
      ? '达到门槛'
      : '未达门槛';
  const basis = joinEntry
    ? '频道公开页读到 Join/会员入口；这只证明会员入口可见，不证明广告分成或完整 YPP 已获批。'
    : subscriberCount >= 1_000
      ? `YouTube Data API 返回订阅数 ${subscriberCount.toLocaleString('en-US')}，达到 1,000；公开数据不能证明 YPP 已获批。`
      : `YouTube Data API 返回订阅数 ${subscriberCount.toLocaleString('en-US')}，低于 1,000。`;

  return {
    channelName: channel.snippet?.title ?? target.fallbackName,
    channelUrl: `https://www.youtube.com/channel/${channel.id}`,
    channelId: channel.id,
    subscriberCount,
    videoCount,
    latestVideoDate,
    joinEntry,
    tier,
    basis,
    note: joinEntry ? '会员入口已读到；公开页无法确认广告收益或完整 YPP 状态。' : '会员入口未读到；这不代表频道没有开通会员。订阅数达标也不代表 YPP 已获批。',
  };
}
