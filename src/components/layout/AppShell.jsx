'use client';

import { useEffect, useState, lazy, Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { CartProvider } from '@/contexts/CartContext';
import { DonationProvider } from '@/contexts/DonationContext';
import Navbar from '@/components/navbar';
import StickyBar from '@/components/stickybar';
import CampaignTracker from '@/components/analytics/CampaignTracker';

const StickyQuickDonationForm = lazy(() =>
  import('@/components/donation/StickyQuickDonationForm')
);
const ChatbotWidget = lazy(() => import('@/components/chatbot/ChatbotWidget'));

function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function ChatbotGate() {
  const pathname = usePathname();

  if (pathname !== '/test_bot') {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <ChatbotWidget />
    </Suspense>
  );
}

function DeferredStickyQuickDonationForm() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    const activate = () => {
      if (done) return;
      done = true;
      setReady(true);
    };

    const timer = setTimeout(activate, 15000);
    window.addEventListener('scroll', activate, { once: true, passive: true });
    window.addEventListener('pointerdown', activate, { once: true, passive: true });
    window.addEventListener('touchstart', activate, { once: true, passive: true });
    window.addEventListener('keydown', activate, { once: true, passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', activate);
      window.removeEventListener('pointerdown', activate);
      window.removeEventListener('touchstart', activate);
      window.removeEventListener('keydown', activate);
    };
  }, []);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <StickyQuickDonationForm />
    </Suspense>
  );
}

function CampaignShell() {
  const pathname = usePathname();
  const isEducationFundraiser = pathname === '/fundraising/education';

  if (isEducationFundraiser) return null;

  return (
    <header>
      <StickyBar />
      <Navbar />
      <DeferredStickyQuickDonationForm />
    </header>
  );
}

export default function AppShell({ children }) {
  useEffect(() => {
    document.body.classList.add('banner-visible');
    return () => document.body.classList.remove('banner-visible');
  }, []);

  return (
    <CartProvider>
      <DonationProvider>
        <ScrollToTop />
        <Suspense fallback={null}>
          <CampaignTracker />
        </Suspense>
        <CampaignShell />
        {children}
        <ChatbotGate />
      </DonationProvider>
    </CartProvider>
  );
}
