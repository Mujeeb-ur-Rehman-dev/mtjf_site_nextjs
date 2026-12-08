import { notFound } from 'next/navigation';
import Checkout from '@/views/Checkout';

export const metadata = {
  title: "Checkout Preview",
  description: "Checkout preview.",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <Checkout />;
}
