import Donate from '@/views/Donate';

export async function generateMetadata({ params }) {
  const { projectId } = await params;
  return {
    title: 'Donate to Cause',
    description: 'Make a secure online donation to support this MTJ Foundation cause.',
    alternates: { canonical: `/donate/${projectId}` },
  };
}

export default function Page() {
  return <Donate />;
}
