import DiagnosticCenter from '@/views/DiagnosticCenter';

export const metadata = {
  title: "AAS Lab & Diagnostic Center",
  description: "Learn about MTJ Foundation AAS Lab and Diagnostic Center providing accessible healthcare.",
  alternates: { canonical: "/diagnostic-center" },
};

export default function Page() {
  return <DiagnosticCenter />;
}
