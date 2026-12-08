import ProjectDetail from '@/views/ProjectDetail';

export const metadata = {
  title: "Gaza Emergency Relief",
  description: "Provide urgent food, medical aid, and humanitarian relief for families in Gaza through MTJ Foundation.",
  alternates: { canonical: "/gaza" },
};

export default function Page() {
  return <ProjectDetail forcedProjectId="gaza" />;
}
