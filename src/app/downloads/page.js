import DownloadsPage from '@/views/Downloads';

export const metadata = {
  title: "Downloads",
  description: "Download MTJ Foundation annual reports, policies, and brochures.",
  alternates: { canonical: "/downloads" },
};

export default function Page() {
  return <DownloadsPage />;
}
