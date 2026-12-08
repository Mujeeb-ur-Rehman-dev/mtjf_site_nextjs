import CampaignPledges from '@/views/CampaignPledges';

export const metadata = {
  title: "Campaign Pledges",
  description: "Submit or manage your campaign pledge with MTJ Foundation.",
  alternates: { canonical: "/campaign-pledges" },
};

export default function Page() {
  return <CampaignPledges />;
}
