import AppealDetail from '@/views/AppealDetail';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: 'Appeal Details',
    description: 'Support this urgent MTJ Foundation appeal.',
    alternates: { canonical: `/appeals/${slug}` },
  };
}

export default function Page() {
  return <AppealDetail />;
}
