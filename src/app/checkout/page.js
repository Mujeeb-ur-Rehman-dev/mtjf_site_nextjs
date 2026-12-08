import Checkout from '@/views/Checkout';

export const metadata = {
  title: "Checkout",
  description: "Complete your secure donation to MTJ Foundation.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Checkout />;
}
