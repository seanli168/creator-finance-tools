import TwitchMoneyCalculatorClient from './TwitchMoneyCalculatorClient';

export const metadata = {
  alternates: { canonical: '/tools/twitch-money-calculator/' },
};

export default function Page() {
  return <TwitchMoneyCalculatorClient />;
}
