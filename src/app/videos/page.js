import VideosPage from '@/views/Videos';

export const metadata = {
  title: "Videos",
  description: "Watch documentaries, appeals, and beneficiary stories from MTJ Foundation.",
  alternates: { canonical: "/videos" },
};

export default function Page() {
  return <VideosPage />;
}
