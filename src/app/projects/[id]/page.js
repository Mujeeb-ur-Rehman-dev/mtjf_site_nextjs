import ProjectDetail from '@/views/ProjectDetail';
import { PROJECTS_DETAIL_DATA } from '@/data/projectsData';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = PROJECTS_DETAIL_DATA?.[id];
  const title = project?.title || project?.heroTitle || 'Project Details';
  const description =
    project?.subtitle ||
    project?.description ||
    'Learn more about this MTJ Foundation humanitarian project and how you can support it.';

  return {
    title,
    description,
    alternates: { canonical: `/projects/${id}` },
    openGraph: {
      title: `${title} | MTJ Foundation`,
      description,
      url: `/projects/${id}`,
    },
  };
}

export default function Page() {
  return <ProjectDetail />;
}
