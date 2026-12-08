import ProjectDetail from '@/views/ProjectDetail';

export const metadata = {
  title: "Fitrana (Zakat al-Fitr)",
  description: "Give your Fitrana through MTJ Foundation so vulnerable families can celebrate Eid with dignity.",
  alternates: { canonical: "/fitrana" },
};

export default function Page() {
  return <ProjectDetail forcedProjectId="fitrana" />;
}
