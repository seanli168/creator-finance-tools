import { checkPublicYouTubeChannel, YouTubeCheckerError } from '@/lib/youtube-monetization-checker';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const bodyText = await request.text();
  if (bodyText.length > 1_024) {
    return Response.json({ error: 'Please enter a channel URL, @handle, or channel ID only.' }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(bodyText);
  } catch {
    return Response.json({ error: 'The request was not valid JSON.' }, { status: 400 });
  }

  const input = body && typeof body === 'object' ? (body as Record<string, unknown>).channel : null;
  if (typeof input !== 'string' || input.length > 300) {
    return Response.json({ error: 'Enter a YouTube channel URL, @handle, or channel ID (up to 300 characters).' }, { status: 400 });
  }

  try {
    const result = await checkPublicYouTubeChannel(input);
    if (!result) {
      return Response.json({ error: 'That format was not recognized. Use a YouTube channel URL, @handle, or UC channel ID.' }, { status: 400 });
    }

    return Response.json(result, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    if (error instanceof YouTubeCheckerError) {
      return Response.json({ error: error.message }, {
        status: error.status,
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      });
    }
    return Response.json({ error: 'The channel check failed. Please try again.' }, {
      status: 502,
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  }
}
