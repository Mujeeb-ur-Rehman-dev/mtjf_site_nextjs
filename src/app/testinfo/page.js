import { notFound } from 'next/navigation';
import Home from '@/views/Home';

export const metadata = {
  title: "Home Info Preview",
  description: "MTJ Foundation home information preview.",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <Home showHomeInfoSection={true} />;
}
