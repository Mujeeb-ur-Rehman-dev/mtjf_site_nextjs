import PrivacyPolicyPage from '@/views/PrivacyPolicyPage';

export const metadata = {
  title: "Privacy Policy",
  description: "Read the MTJ Foundation privacy policy and data protection practices.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
