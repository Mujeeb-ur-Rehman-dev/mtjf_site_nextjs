import BlogsDetails from '@/views/BlogsDetails';
import { getBlogById } from '@/data/blogsData';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const blog = getBlogById(id);
  const title = blog?.title || 'Blog Story';
  const description =
    blog?.excerpt ||
    blog?.subtitle ||
    'Read stories of humanitarian impact and community transformation from MTJ Foundation.';

  return {
    title,
    description,
    alternates: { canonical: `/blogs/${id}` },
    openGraph: {
      type: 'article',
      title: `${title} | MTJ Foundation`,
      description,
      url: `/blogs/${id}`,
    },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const blog = getBlogById(id);
  const articleSchema = blog
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: blog.title,
        description: blog.excerpt || blog.subtitle || '',
        author: {
          '@type': 'Organization',
          name: 'MTJ Foundation',
        },
        publisher: {
          '@type': 'Organization',
          name: 'MTJ Foundation',
          logo: {
            '@type': 'ImageObject',
            url: 'https://mtjfoundation.org/logo512.png',
          },
        },
      }
    : null;

  return (
    <>
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}
      <BlogsDetails />
    </>
  );
}
