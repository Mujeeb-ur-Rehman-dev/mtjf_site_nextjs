import MonthlyMembershipCampaign from '@/views/MonthlyMembershipCampaign';

export const metadata = {
  title: "Monthly Membership Campaign",
  description: "Become a monthly member of MTJ Foundation to sustain healthcare, education, and food programs.",
  alternates: { canonical: "/membership-campaign" },
};

export default function Page() {
  return <MonthlyMembershipCampaign />;
}
