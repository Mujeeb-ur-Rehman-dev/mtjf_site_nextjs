import DonorDonationView from '@/views/DonorDonationView';

export const metadata = {
  title: 'Donation Details',
  description: 'View your MTJ Foundation donation receipt and details.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DonorDonationView />;
}
