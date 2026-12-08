import AlfalahCardRedirect from '@/views/AlfalahCardRedirect';

export const metadata = {
  title: "Payment Redirect",
  description: "Redirecting to Bank Alfalah secure payment gateway.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AlfalahCardRedirect />;
}
