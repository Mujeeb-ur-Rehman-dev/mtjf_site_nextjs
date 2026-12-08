export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/checkout',
          '/test-checkout',
          '/test-checkout-b',
          '/test_checkout_b',
          '/test_bot',
          '/testinfo',
          '/new_footer',
          '/donor-login',
          '/donor/',
          '/donate/alfalah-card',
          '/thanks',
          '/thank-you',
          '/payment-failed',
          '/pending',
        ],
      },
    ],
    sitemap: 'https://mtjfoundation.org/sitemap.xml',
  };
}
