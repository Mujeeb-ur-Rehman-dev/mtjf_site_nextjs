import BlogsPage from '@/views/Blogs';

export const metadata = {
  title: "Blogs & Stories",
  description: "Read stories of impact, humanitarian insights, and updates from MTJ Foundation.",
  alternates: { canonical: "/blogs" },
};

export default function Page() {
  return <BlogsPage />;
}
