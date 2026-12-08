import NewsPage from '@/views/News';

export const metadata = {
  title: "Latest News",
  description: "Stay updated with the latest news and announcements from MTJ Foundation.",
  alternates: { canonical: "/media/news" },
};

export default function Page() {
  return <NewsPage />;
}
