import ProjectDetail from '@/views/ProjectDetail';

export const metadata = {
  title: "Laylat-ul-Qadar Campaign",
  description: "Multiply your rewards in Laylat-ul-Qadar by supporting life-saving welfare initiatives with MTJ Foundation.",
  alternates: { canonical: "/laylat-ul-qadar" },
};

export default function Page() {
  return <ProjectDetail forcedProjectId="layla_tul_qadr" />;
}
