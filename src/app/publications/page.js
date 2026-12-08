import Publications from '@/views/Publications';

export const metadata = {
  title: "Publications & Reports",
  description: "Browse MTJ Foundation annual reports, impact publications, and transparency documents.",
  alternates: { canonical: "/publications" },
};

export default function Page() {
  return <Publications />;
}
