import { notFound } from 'next/navigation';
import Home from '@/views/Home';

export const metadata = {
  title: "Chatbot Preview",
  description: "MTJ Foundation interactive assistant preview.",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (process.env.NODE_ENV === 'production') notFound();
  return <Home />;
}
