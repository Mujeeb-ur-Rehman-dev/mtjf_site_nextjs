import VolunteerRegistration from '@/views/VolunteerRegistration';

export const metadata = {
  title: "Volunteer Registration",
  description: "Register as a volunteer with MTJ Foundation and serve communities across Pakistan.",
  alternates: { canonical: "/volunteerRegistration" },
};

export default function Page() {
  return <VolunteerRegistration />;
}
