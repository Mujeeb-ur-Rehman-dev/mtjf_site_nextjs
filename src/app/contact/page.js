import Contact from '@/views/Contact';

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with MTJ Foundation offices in Pakistan, UK, USA, and Canada.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <Contact />;
}
