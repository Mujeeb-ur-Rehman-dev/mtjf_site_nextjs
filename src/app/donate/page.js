import Donate from '@/views/Donate';

export const metadata = {
  title: "Donate Now",
  description: "Donate Zakat, Sadaqah, or general charity online to support MTJ Foundation programs.",
  alternates: { canonical: "/donate" },
};

export default function Page() {
  return <Donate />;
}
