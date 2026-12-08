import { parseYouTubeChannelInput } from '@/lib/youtube-checker-input';
import { getChannel, getLatestPublicUpload, YouTubeCheckerError } from '@/lib/youtube-data-api';
import { buildYouTubeCheckerResult } from '@/lib/youtube-checker-result';

export { YouTubeCheckerError };

export async function checkPublicYouTubeChannel(input: string) {
  const target = parseYouTubeChannelInput(input);
  if (!target) return null;

  const channel = await getChannel(target);
  if (!channel) throw new YouTubeCheckerError('The YouTube Data API did not find a channel for that input.', 404);
  const latestVideoDate = await getLatestPublicUpload(channel.uploadsPlaylistId);
  return buildYouTubeCheckerResult(channel, latestVideoDate, target.fallbackName);
}
