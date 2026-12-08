import MediaCoverageCardsList from '@/views/MediaCoverageCardsList';

export const metadata = {
  title: "Media Coverage",
  description: "Read news articles and press coverage featuring MTJ Foundation.",
  alternates: { canonical: "/media/coverage" },
};

export default function Page() {
  return <MediaCoverageCardsList />;
}
