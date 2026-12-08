import EventPledges from '@/views/EventPledges';

export const metadata = {
  title: "Event Pledges",
  description: "Make an event pledge to support MTJ Foundation humanitarian programs.",
  alternates: { canonical: "/event-pledges" },
};

export default function Page() {
  return <EventPledges />;
}
