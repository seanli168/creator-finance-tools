import type { ChannelInputTarget } from '@/lib/youtube-checker-input';

export class YouTubeCheckerError extends Error {
  status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.status = status;
  }
}

type YouTubeApiError = {
  error?: { errors?: Array<{ reason?: string }> };
};

type Channel = {
  id: string;
  title: string;
  subscriberCount: number;
  videoCount: number;
  uploadsPlaylistId: string | null;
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

export async function getChannel(target: ChannelInputTarget): Promise<Channel | null> {
  const response = await apiGet<{
    items?: Array<{
      id: string;
      snippet?: { title?: string };
      statistics?: { subscriberCount?: string; videoCount?: string };
      contentDetails?: { relatedPlaylists?: { uploads?: string } };
    }>;
  }>('channels', { part: 'snippet,statistics,contentDetails', ...target.lookup });

  const item = response.items?.[0];
  const subscribers = item?.statistics?.subscriberCount;
  const videos = item?.statistics?.videoCount;
  if (!item) return null;
  if (subscribers == null || videos == null) {
    throw new YouTubeCheckerError('The YouTube Data API did not return public subscriber and video counts for this channel.', 422);
  }

  return {
    id: item.id,
    title: item.snippet?.title ?? target.fallbackName,
    subscriberCount: Number(subscribers),
    videoCount: Number(videos),
    uploadsPlaylistId: item.contentDetails?.relatedPlaylists?.uploads ?? null,
  };
}

export async function getLatestPublicUpload(uploadsPlaylistId: string | null): Promise<string> {
  if (!uploadsPlaylistId) return 'No public upload date was returned.';
  const playlist = await apiGet<{ items?: Array<{ contentDetails?: { videoId?: string } }> }>('playlistItems', {
    part: 'contentDetails',
    playlistId: uploadsPlaylistId,
    maxResults: '1',
  });
  const videoId = playlist.items?.[0]?.contentDetails?.videoId;
  if (!videoId) return 'No public upload date was returned.';

  const videos = await apiGet<{ items?: Array<{ snippet?: { publishedAt?: string } }> }>('videos', {
    part: 'snippet',
    id: videoId,
  });
  const publishedAt = videos.items?.[0]?.snippet?.publishedAt;
  return publishedAt ? new Date(publishedAt).toISOString().slice(0, 10) : 'No public upload date was returned.';
}
