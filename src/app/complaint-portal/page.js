import ComplaintPortal from '@/views/ComplaintPortal';

export const metadata = {
  title: "Complaint & Feedback Portal",
  description: "Submit feedback or complaints to MTJ Foundation through our official portal.",
  alternates: { canonical: "/complaint-portal" },
};

export default function Page() {
  return <ComplaintPortal />;
}
