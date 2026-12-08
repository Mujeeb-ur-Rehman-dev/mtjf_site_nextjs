import ZakatCalculator from '@/views/ZakatCalculator';

export const metadata = {
  title: "Zakat Calculator",
  description: "Calculate your Zakat accurately based on current gold and silver nisab rates with MTJ Foundation.",
  alternates: { canonical: "/zakat-calculator" },
};

export default function Page() {
  return <ZakatCalculator />;
}
