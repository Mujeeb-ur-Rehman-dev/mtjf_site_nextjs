import About from '@/views/About';

export const metadata = {
  title: "About Us",
  description: "Learn about Molana Tariq Jamil (MTJ) Foundation, our mission, leadership, and humanitarian impact across Pakistan.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <About />;
}
