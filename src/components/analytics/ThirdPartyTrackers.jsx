'use client';

import { useEffect } from 'react';

export default function ThirdPartyTrackers() {
  useEffect(() => {
    let loaded = false;

    const timerIds = [];

    function scheduleScript(fn, delayMs) {
      const id = setTimeout(fn, delayMs);
      timerIds.push(id);
    }

    function loadThirdPartyTrackers() {
      if (loaded) return;
      loaded = true;

      // Stagger heavy third-party scripts across separate tasks to avoid main-thread blocking on mobile
      // 1. Google Analytics & Google Ads
      scheduleScript(() => {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
          window.dataLayer.push(arguments);
        };
        window.gtag('js', new Date());
        window.gtag('config', 'G-2HV2CQDWBD');
        window.gtag('config', 'AW-11485721085');
        window.gtag('config', 'AW-17726011052');
        window.gtag('config', 'AW-11251086839');
        window.gtag('config', 'AW-18247055351');

        const gtagScript = document.createElement('script');
        gtagScript.async = true;
        gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-2HV2CQDWBD';
        document.head.appendChild(gtagScript);
      }, 0);

      // 2. Google Tag Manager
      scheduleScript(() => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        const gtmScript = document.createElement('script');
        gtmScript.async = true;
        gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-M8JZKWN';
        document.head.appendChild(gtmScript);
      }, 250);

      // 3. Meta Pixel
      scheduleScript(() => {
        if (!window.fbq) {
          const n = (window.fbq = function () {
            n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
          });
          if (!window._fbq) window._fbq = n;
          n.push = n;
          n.loaded = true;
          n.version = '2.0';
          n.queue = [];
          const fbScript = document.createElement('script');
          fbScript.async = true;
          fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
          document.head.appendChild(fbScript);
        }
        window.fbq('init', '1330219438379131');
        window.fbq('init', '2628530690852962');
        window.fbq('track', 'PageView');
      }, 500);

      // 4. Microsoft Clarity
      scheduleScript(() => {
        window.clarity =
          window.clarity ||
          function () {
            (window.clarity.q = window.clarity.q || []).push(arguments);
          };
        const clarityScript = document.createElement('script');
        clarityScript.async = true;
        clarityScript.src = 'https://www.clarity.ms/tag/w7cfq3cvgw';
        document.head.appendChild(clarityScript);
      }, 750);
    }

    let timeoutId = null;
    let idleId = null;

    function scheduleTrackers() {
      timeoutId = setTimeout(() => {
        if (typeof window.requestIdleCallback === 'function') {
          idleId = window.requestIdleCallback(loadThirdPartyTrackers, { timeout: 2000 });
        } else {
          loadThirdPartyTrackers();
        }
      }, 15000);
    }

    if (document.readyState === 'complete') {
      scheduleTrackers();
    } else {
      window.addEventListener('load', scheduleTrackers, { once: true });
    }

    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((evt) => {
      window.addEventListener(evt, loadThirdPartyTrackers, { once: true, passive: true });
    });

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (idleId && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      timerIds.forEach((id) => clearTimeout(id));
      window.removeEventListener('load', scheduleTrackers);
      events.forEach((evt) => {
        window.removeEventListener(evt, loadThirdPartyTrackers);
      });
    };
  }, []);

  return null;
}
