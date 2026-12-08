import DonorLogin from '@/views/DonorLogin';

export const metadata = {
  title: "Donor Portal Login",
  description: "Sign in to the MTJ Foundation Donor Portal to view your donations and receipts.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <DonorLogin />;
}
