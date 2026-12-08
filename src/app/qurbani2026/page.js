import ProjectDetail from '@/views/ProjectDetail';

export const metadata = {
  title: "Qurbani Baraye Mustehqeen",
  description: "Fulfill your Qurbani obligation with MTJ Foundation and deliver fresh meat to deserving families.",
  alternates: { canonical: "/qurbani2026" },
};

export default function Page() {
  return <ProjectDetail forcedProjectId="qurbani-baraye-mustehqeen" />;
}
