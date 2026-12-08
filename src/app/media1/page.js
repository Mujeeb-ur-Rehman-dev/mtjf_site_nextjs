import DownloadsPageFirst from '@/views/DownloadsFirst';

export const metadata = {
  title: "Media & Downloads",
  description: "Download MTJ Foundation media kits and official resources.",
  alternates: { canonical: "/downloads" },
};

export default function Page() {
  return <DownloadsPageFirst />;
}
