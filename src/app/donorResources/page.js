import DonorResources from '@/views/DonorResources';

export const metadata = {
  title: "Donor Resources",
  description: "Access donor guides, tax exemption details, and support resources for MTJ Foundation.",
  alternates: { canonical: "/donorResources" },
};

export default function Page() {
  return <DonorResources />;
}
