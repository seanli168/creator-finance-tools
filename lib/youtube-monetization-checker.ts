export type SignalState = 'found' | 'not_found' | 'unavailable';

export type PublicSignal = {
  name: string;
  value: string;
  state: SignalState;
  source: string;
};

export type CheckResult = {
  channelName: string | null;
  channelUrl: string;
  channelId: string | null;
  sampleVideoCount: number;
  signals: PublicSignal[];
  conclusion: string;
  conflict: boolean;
  conflictDetails: string | null;
  readAttempts: string[];
};

type PageRead = {
  html: string;
  playerResponse: Record<string, unknown> | null;
  initialData: Record<string, unknown> | null;
};

function extractAssignedJson(html: string, name: string): Record<string, unknown> | null {
  const markers = [`var ${name} =`, `let ${name} =`, `${name} =`, `window["${name}"] =`];
  let start = -1;

  for (const marker of markers) {
    const markerIndex = html.indexOf(marker);
    if (markerIndex >= 0) {
      start = html.indexOf('{', markerIndex + marker.length);
      if (start >= 0) break;
    }
  }

  if (start < 0) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < html.length; index += 1) {
    const character = html[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === '\\') escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') inString = true;
    else if (character === '{') depth += 1;
    else if (character === '}') {
      depth -= 1;
      if (depth === 0) {
        try {
          const parsed: unknown = JSON.parse(html.slice(start, index + 1));
          return parsed && typeof parsed === 'object' ? parsed as Record<string, unknown> : null;
        } catch {
          return null;
        }
      }
    }
  }

  return null;
}

function visitObjects(value: unknown, visit: (object: Record<string, unknown>) => void, depth = 0) {
  if (!value || typeof value !== 'object' || depth > 45) return;
  if (Array.isArray(value)) {
    for (const child of value) visitObjects(child, visit, depth + 1);
    return;
  }
  const object = value as Record<string, unknown>;
  visit(object);
  for (const child of Object.values(object)) visitObjects(child, visit, depth + 1);
}

function textValue(value: unknown): string | null {
  if (typeof value === 'string') return value.trim() || null;
  if (!value || typeof value !== 'object') return null;
  const object = value as Record<string, unknown>;
  if (typeof object.simpleText === 'string') return object.simpleText.trim() || null;
  if (Array.isArray(object.runs)) {
    const text = object.runs
      .map((run) => run && typeof run === 'object' ? (run as Record<string, unknown>).text : null)
      .filter((part): part is string => typeof part === 'string')
      .join('')
      .trim();
    return text || null;
  }
  return null;
}

function channelMetadata(data: Record<string, unknown> | null) {
  let title: string | null = null;
  let channelId: string | null = null;
  let subscribers: string | null = null;
  let videoCount: string | null = null;
  let memberEntry = false;
  const videoIds = new Set<string>();

  if (!data) return { title, channelId, subscribers, videoCount, memberEntry, videoIds: [] };

  visitObjects(data, (object) => {
    if (!title && object.channelMetadataRenderer && typeof object.channelMetadataRenderer === 'object') {
      const metadata = object.channelMetadataRenderer as Record<string, unknown>;
      title = textValue(metadata.title);
      channelId = typeof metadata.externalId === 'string' ? metadata.externalId : null;
    }
    if (!title && object.c4TabbedHeaderRenderer && typeof object.c4TabbedHeaderRenderer === 'object') {
      const header = object.c4TabbedHeaderRenderer as Record<string, unknown>;
      title = textValue(header.title);
      channelId = typeof header.channelId === 'string' ? header.channelId : channelId;
      subscribers = textValue(header.subscriberCountText) ?? subscribers;
      videoCount = textValue(header.videosCountText) ?? videoCount;
    }
    if (!subscribers && Object.hasOwn(object, 'subscriberCountText')) {
      subscribers = textValue(object.subscriberCountText);
    }
    if (!videoCount && Object.hasOwn(object, 'videoCountText')) {
      videoCount = textValue(object.videoCountText);
    }
    if (object.videoRenderer && typeof object.videoRenderer === 'object') {
      const videoId = (object.videoRenderer as Record<string, unknown>).videoId;
      if (typeof videoId === 'string' && /^[\w-]{11}$/.test(videoId)) videoIds.add(videoId);
    }
    const button = object.buttonRenderer;
    if (button && typeof button === 'object') {
      const text = textValue((button as Record<string, unknown>).text)?.toLowerCase();
      if (text === 'join' || text === 'become a member') memberEntry = true;
    }
  });

  return { title, channelId, subscribers, videoCount, memberEntry, videoIds: [...videoIds].slice(0, 3) };
}

function pageReads(html: string): PageRead {
  return {
    html,
    playerResponse: extractAssignedJson(html, 'ytInitialPlayerResponse'),
    initialData: extractAssignedJson(html, 'ytInitialData'),
  };
}

function hasNonEmptyArray(value: unknown) {
  return Array.isArray(value) && value.length > 0;
}

function playerAdSignal(response: Record<string, unknown> | null): 'yes' | 'no' | 'unknown' {
  if (!response) return 'unknown';
  const result = { found: false, explicitlyEmpty: false };
  visitObjects(response, (object) => {
    for (const key of ['adPlacements', 'playerAds', 'adSlots']) {
      if (!Object.hasOwn(object, key)) continue;
      result.found ||= hasNonEmptyArray(object[key]);
      result.explicitlyEmpty ||= Array.isArray(object[key]) && object[key].length === 0;
    }
  });
  if (result.found) return 'yes';
  if (result.explicitlyEmpty) return 'no';
  return 'unknown';
}

function hasPaidPromotion(response: Record<string, unknown> | null, initialData: Record<string, unknown> | null) {
  let detected = false;
  for (const data of [response, initialData]) {
    if (!data) continue;
    visitObjects(data, (object) => {
      for (const [key, value] of Object.entries(object)) {
        if (!/paidContentOverlayRenderer|paidContentText|containsPaidPromotion|paidPromotion/i.test(key)) continue;
        if (value !== false && value !== null && value !== '' && value !== 0) detected = true;
      }
    });
  }
  return detected;
}

function channelUrl(input: string): { url: string; label: string } | null {
  const value = input.trim();
  if (/^UC[\w-]{10,}$/.test(value)) {
    return { url: `https://www.youtube.com/channel/${value}`, label: value };
  }
  if (/^@[\w.-]{2,100}$/.test(value)) {
    return { url: `https://www.youtube.com/${value}`, label: value };
  }

  let parsed: URL;
  try {
    parsed = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    return null;
  }
  if (!['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(parsed.hostname.toLowerCase())) return null;

  const segments = parsed.pathname.split('/').filter(Boolean);
  if (segments[0]?.startsWith('@') && /^@[\w.-]{2,100}$/.test(segments[0])) {
    return { url: `https://www.youtube.com/${segments[0]}`, label: segments[0] };
  }
  if (segments[0] === 'channel' && /^UC[\w-]{10,}$/.test(segments[1] ?? '')) {
    return { url: `https://www.youtube.com/channel/${segments[1]}`, label: segments[1] };
  }
  if (['c', 'user'].includes(segments[0] ?? '') && /^[\w.-]{2,100}$/.test(segments[1] ?? '')) {
    return { url: `https://www.youtube.com/${segments[0]}/${segments[1]}`, label: segments[1] };
  }
  return null;
}

async function fetchYouTubePage(url: string, redirects = 0): Promise<{ read: PageRead | null; reason: string }> {
  try {
    const response = await fetch(url, {
      cache: 'no-store',
      redirect: 'manual',
      signal: AbortSignal.timeout(8_000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; CreatorFinanceHubChecker/1.0)',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    if (response.status >= 300 && response.status < 400) {
      if (redirects >= 2) return { read: null, reason: 'The public page redirected more than twice.' };
      const location = response.headers.get('location');
      if (!location) return { read: null, reason: `YouTube returned HTTP ${response.status} without a readable destination.` };
      const next = new URL(location, url);
      if (!['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(next.hostname.toLowerCase())) {
        return { read: null, reason: `YouTube redirected to ${next.hostname}; no external sign-in or consent page was followed.` };
      }
      return fetchYouTubePage(next.toString(), redirects + 1);
    }
    if (!response.ok) return { read: null, reason: `YouTube returned HTTP ${response.status}.` };
    const html = await response.text();
    if (!html || html.length > 12_000_000) return { read: null, reason: 'YouTube returned no usable public page data.' };
    return { read: pageReads(html), reason: '' };
  } catch (error) {
    const reason = error instanceof Error && error.name === 'TimeoutError' ? 'The public page request timed out.' : 'The public page could not be fetched.';
    return { read: null, reason };
  }
}

export async function checkPublicYouTubeChannel(input: string): Promise<CheckResult | null> {
  const target = channelUrl(input);
  if (!target) return null;

  const channelPage = await fetchYouTubePage(target.url);
  const metadata = channelMetadata(channelPage.read?.initialData ?? null);
  const canonicalChannel = metadata.channelId
    ? `https://www.youtube.com/channel/${metadata.channelId}`
    : target.url;
  const videoIds = metadata.videoIds;
  const videoReads = await Promise.all(videoIds.map(async (videoId) => ({
    videoId,
    result: await fetchYouTubePage(`https://www.youtube.com/watch?v=${videoId}`),
  })));

  const sampleAds = videoReads.map(({ videoId, result }) => ({ videoId, status: playerAdSignal(result.read?.playerResponse ?? null) }));
  const anyAds = sampleAds.some((sample) => sample.status === 'yes');
  const explicitNoAds = sampleAds.some((sample) => sample.status === 'no');
  const conflict = anyAds && explicitNoAds;
  const sponsorships = videoReads.filter(({ result }) => hasPaidPromotion(result.read?.playerResponse ?? null, result.read?.initialData ?? null));
  const attempts = [
    `Channel page: ${target.url}`,
    ...videoReads.map(({ videoId }) => `Public video page: https://www.youtube.com/watch?v=${videoId}`),
  ];
  if (channelPage.reason) attempts.push(`Channel page read: ${channelPage.reason}`);
  for (const { videoId, result } of videoReads) {
    if (result.reason) attempts.push(`Video ${videoId} read: ${result.reason}`);
  }
  if (videoIds.length === 0) attempts.push('Video-page sampling: no public video IDs could be read from the channel page.');

  const channelDataReadable = Boolean(channelPage.read?.initialData);
  const signalReadError = channelPage.reason || 'The page loaded, but its public channel metadata was not readable.';
  const signals: PublicSignal[] = [
    {
      name: 'Public subscriber count',
      value: metadata.subscribers ?? (channelDataReadable ? 'Could not read a subscriber count from the public channel markup.' : signalReadError),
      state: metadata.subscribers ? 'found' : channelDataReadable ? 'not_found' : 'unavailable',
      source: target.url,
    },
    {
      name: 'Public video count',
      value: metadata.videoCount ?? (videoIds.length ? `The channel markup exposed ${videoIds.length} recent public video page${videoIds.length === 1 ? '' : 's'} for sampling; total channel video count was not exposed.` : channelDataReadable ? 'Could not read a total video count from the public channel markup.' : signalReadError),
      state: metadata.videoCount ? 'found' : channelDataReadable ? 'not_found' : 'unavailable',
      source: target.url,
    },
    {
      name: 'Channel membership entry',
      value: metadata.memberEntry ? 'A visible “Join” / “Become a member” button was found in the channel page data.' : channelDataReadable ? 'No membership button was found in the fetched public channel page data; absence in this response does not prove memberships are disabled.' : signalReadError,
      state: metadata.memberEntry ? 'found' : channelDataReadable ? 'not_found' : 'unavailable',
      source: target.url,
    },
    {
      name: 'Ad configuration in sampled video pages',
      value: videoReads.length === 0
        ? 'Could not inspect video pages because no public video IDs were readable.'
        : conflict
          ? 'Signal conflict across sampled pages: some returned ad-placement metadata and some returned an explicitly empty placement list. This does not indicate channel revenue status.'
          : anyAds
            ? `Ad-placement metadata was present in ${sampleAds.filter((sample) => sample.status === 'yes').length} of ${videoReads.length} sampled video page${videoReads.length === 1 ? '' : 's'}. YouTube may serve ads even when a channel is not receiving a revenue share.`
            : explicitNoAds
              ? 'Sampled public player responses explicitly returned empty ad-placement lists; this is not proof the channel is not monetized.'
              : 'No stable ad-placement field was readable from the sampled public player responses; this does not mean no ads are shown.',
      state: anyAds ? 'found' : explicitNoAds ? 'not_found' : 'unavailable',
      source: videoReads.map(({ videoId }) => `https://www.youtube.com/watch?v=${videoId}`).join(' · ') || 'No sample video URL available',
    },
    {
      name: 'Paid promotion disclosure in sampled video pages',
      value: videoReads.length === 0
        ? 'Could not inspect video pages because no public video IDs were readable.'
        : sponsorships.length
          ? `An explicit paid-promotion marker was found on ${sponsorships.length} of ${videoReads.length} sampled video page${videoReads.length === 1 ? '' : 's'}. This is evidence of a disclosed brand promotion, not YouTube ad revenue.`
          : 'No explicit paid-promotion marker was readable on the sampled pages; this does not prove a video has no sponsor.',
      state: sponsorships.length ? 'found' : videoReads.length ? 'not_found' : 'unavailable',
      source: videoReads.map(({ videoId }) => `https://www.youtube.com/watch?v=${videoId}`).join(' · ') || 'No sample video URL available',
    },
  ];

  const hasAnyEvidence = signals.some((signal) => signal.state === 'found');
  const conclusion = !hasAnyEvidence
    ? '无法确认：没有读到可用的公开变现信号；请看下方逐项读取结果与尝试地址。'
    : metadata.memberEntry
      ? '发现公开的频道会员入口，只能说明会员功能入口可见；不能据此确认广告分成或频道的完整 YPP 状态。'
      : sponsorships.length
        ? '发现样本视频的付费推广披露，只能说明这些视频公开标注了商业合作；不能据此确认 YouTube 广告收益已开通。'
        : anyAds
          ? '发现样本视频页的广告配置痕迹，但 YouTube 可能在未向频道分成时也投放广告；无法据此确认收益开通。'
          : '只读到了频道公开资料，证据不足以确认 YouTube 收益功能是否开通。';

  return {
    channelName: metadata.title,
    channelUrl: canonicalChannel,
    channelId: metadata.channelId,
    sampleVideoCount: videoReads.length,
    signals,
    conclusion,
    conflict,
    conflictDetails: conflict ? signals[3].value : null,
    readAttempts: attempts,
  };
}

