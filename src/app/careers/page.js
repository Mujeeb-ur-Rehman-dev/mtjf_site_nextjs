import Careers from '@/views/Careers';

export const metadata = {
  title: "Careers",
  description: "Explore career opportunities and open positions at MTJ Foundation.",
  alternates: { canonical: "/careers" },
};

export default function Page() {
  return <Careers />;
}
