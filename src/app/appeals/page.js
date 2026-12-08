import AppealsListing from '@/views/AppealsListing';

export const metadata = {
  title: "Urgent Appeals",
  description: "Support urgent humanitarian appeals and emergency relief campaigns at MTJ Foundation.",
  alternates: { canonical: "/appeals" },
};

export default function Page() {
  return <AppealsListing />;
}
