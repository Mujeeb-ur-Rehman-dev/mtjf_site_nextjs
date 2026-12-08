import EventsPage from '@/views/EventsPage';

export const metadata = {
  title: "Events",
  description: "Discover upcoming and past fundraising and community events by MTJ Foundation.",
  alternates: { canonical: "/events" },
};

export default function Page() {
  return <EventsPage />;
}
