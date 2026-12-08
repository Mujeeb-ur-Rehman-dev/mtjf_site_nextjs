import { notFound } from 'next/navigation';
import NewFooterPage from '@/views/NewFooterPage';

export const metadata = {
  title: "Footer Preview",
  description: "Footer preview.",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <NewFooterPage />;
}
