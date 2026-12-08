import Home from '@/views/Home';

export const metadata = {
  title: 'MTJ Foundation | Serving Humanity with Compassion',
  description:
    'Support MTJ Foundation in transforming lives across Pakistan through healthcare, education, clean water, Apna Ghar orphanages, and emergency relief.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return <Home />;
}
