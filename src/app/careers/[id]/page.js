import JobDetail from '@/views/JobDetail';

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: 'Career Opportunity',
    description: 'View job details and apply to join MTJ Foundation.',
    alternates: { canonical: `/careers/${id}` },
  };
}

export default function Page() {
  return <JobDetail />;
}
