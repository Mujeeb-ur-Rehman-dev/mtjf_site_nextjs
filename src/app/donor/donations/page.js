import DonorDonations from '@/views/DonorDonations';

export const metadata = {
  title: "My Donations",
  description: "View your MTJ Foundation donation history.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DonorDonations />;
}
