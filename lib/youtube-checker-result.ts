export type CheckResult = {
  channelName: string;
  channelUrl: string;
  channelId: string;
  subscriberCount: number;
  videoCount: number;
  latestVideoDate: string;
  tier: '达到门槛' | '未达门槛';
  basis: string;
  note: string;
};

type ChannelData = {
  id: string;
  title: string;
  subscriberCount: number;
  videoCount: number;
};

export function buildYouTubeCheckerResult(channel: ChannelData, latestVideoDate: string, fallbackName: string): CheckResult {
  const tier: CheckResult['tier'] = channel.subscriberCount >= 1_000 ? '达到门槛' : '未达门槛';
  const basis = tier === '达到门槛'
    ? `YouTube Data API 返回订阅数 ${channel.subscriberCount.toLocaleString('en-US')}，达到公开订阅门槛 1,000；这不代表 YPP 已获批。`
    : `YouTube Data API 返回订阅数 ${channel.subscriberCount.toLocaleString('en-US')}，低于公开订阅门槛 1,000。`;

  return {
    channelName: channel.title || fallbackName,
    channelUrl: `https://www.youtube.com/channel/${channel.id}`,
    channelId: channel.id,
    subscriberCount: channel.subscriberCount,
    videoCount: channel.videoCount,
    latestVideoDate,
    tier,
    basis,
    note: '这是公开数据的门槛提示，不是 YouTube 收益状态或 YPP 批准结果。YouTube 对超过 1,000 的订阅数向下取整至三位有效数字。',
  };
}
