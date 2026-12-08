import RegionalOffices from '@/views/RegionalOffices';

export const metadata = {
  title: "Regional Offices",
  description: "Find MTJ Foundation regional offices across Pakistan and abroad.",
  alternates: { canonical: "/regional-offices" },
};

export default function Page() {
  return <RegionalOffices />;
}
