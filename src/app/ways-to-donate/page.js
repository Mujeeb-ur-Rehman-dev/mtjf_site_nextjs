import WaysToDonate from '@/views/WaysToDonate';

export const metadata = {
  title: "Ways to Donate",
  description: "Discover bank transfers, online cards, mobile wallets, and international ways to donate to MTJ Foundation.",
  alternates: { canonical: "/ways-to-donate" },
};

export default function Page() {
  return <WaysToDonate />;
}
