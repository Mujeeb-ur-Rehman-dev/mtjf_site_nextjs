import DonationCardsPage from '@/components/donation/projects_menu/DonationCardsPage';

export const metadata = {
  title: "Donation Causes",
  description: "Select specific causes and initiatives to support with MTJ Foundation.",
  alternates: { canonical: "/donate/cards" },
};

export default function Page() {
  return <DonationCardsPage />;
}
