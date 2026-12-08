import Home from '@/views/Home';

export const metadata = {
  title: "Home",
  description: "Support MTJ Foundation in transforming lives across Pakistan through healthcare, education, clean water, and emergency relief.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <Home />;
}
