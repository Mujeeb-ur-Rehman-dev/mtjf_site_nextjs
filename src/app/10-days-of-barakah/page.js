import ProjectDetail from '@/views/ProjectDetail';

export const metadata = {
  title: "10 Days of Barakah",
  description: "Maximize your charity during the blessed 10 days of Dhul-Hijjah with MTJ Foundation.",
  alternates: { canonical: "/10-days-of-barakah" },
};

export default function Page() {
  return <ProjectDetail forcedProjectId="10-days-of-barakah" />;
}
