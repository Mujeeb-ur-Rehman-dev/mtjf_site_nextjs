import MediaPage from '@/views/MediaPage';

export const metadata = {
  title: "Media",
  description: "Explore MTJ Foundation media coverage, news, videos, and impact stories.",
  alternates: { canonical: "/media" },
};

export default function Page() {
  return <MediaPage />;
}
