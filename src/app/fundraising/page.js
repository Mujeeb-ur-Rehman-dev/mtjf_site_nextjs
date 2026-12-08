import MembershipCampaign from '@/views/MembershipCampaign';

export const metadata = {
  title: "Fundraising Campaign",
  description: "Join MTJ Foundation fundraising campaign and help build sustainable welfare programs.",
  alternates: { canonical: "/fundraising" },
};

export default function Page() {
  return <MembershipCampaign />;
}
