import Projects from '@/views/Projects';

export const metadata = {
  title: "Our Projects",
  description: "Explore MTJ Foundation welfare programs including health, education, clean water, Apna Ghar, disaster management, and community services.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return <Projects />;
}
