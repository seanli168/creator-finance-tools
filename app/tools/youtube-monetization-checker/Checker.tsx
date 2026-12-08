import ChannelChecker from '@/components/youtube-checker/ChannelChecker';

export default function Checker() {
  return <ChannelChecker description="Compare the channel’s public subscriber total, public upload count, and latest upload date in one place." limitNote="The API rounds subscriber totals above 1,000 down to three significant figures; a public count cannot reveal private YPP decisions." />;
}
